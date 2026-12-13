import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data';
import { createBookingSchema } from './schema/bookings.schema';
import type {
  CreateBookingDto,
  UpdateBookingDto,
  QueryBookingDto,
} from './schema/bookings.schema';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(query: QueryBookingDto) {
    const { room, date, page, limit } = query;
    const result = this.items.filter(
      (b) => (!room || b.room === room) && (!date || b.date === date),
    );
    return this.paginate(result, page, limit);
  }

  search(q?: string) {
    const keyword = (q ?? '').toLowerCase();
    const result = this.items.filter((b) => b.bookedBy.toLowerCase().includes(keyword));
    return this.paginate(result, 1, 50);
  }

  findOne(id: number) {
    const item = this.items.find((b) => b.id === id);
    if (!item) throw new NotFoundException('booking not found');
    return item;
  }

  create(dto: CreateBookingDto) {
    const item: Booking = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateBookingDto) {
    const item = this.findOne(id);

    // รวมข้อมูลเดิมกับที่แก้ แล้วตรวจกฎทั้งหมดอีกรอบ (รวม refine)
    const merged = createBookingSchema.safeParse({ ...item, ...dto });
    if (!merged.success) {
      throw new BadRequestException(
        merged.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
      );
    }

    Object.assign(item, merged.data);
    return item;
  }

  remove(id: number) {
    const index = this.items.findIndex((b) => b.id === id);
    if (index === -1) throw new NotFoundException('booking not found');
    this.items.splice(index, 1);
  }

  private paginate(list: Booking[], page: number, limit: number) {
    const total = list.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    return { data: list.slice(start, start + limit), meta: { page, limit, total, totalPages } };
  }
}