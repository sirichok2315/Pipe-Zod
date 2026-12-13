import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipments.data';
import { createEquipmentSchema } from './schema/equipments.schema';
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
  QueryEquipmentDto,
} from './schema/equipments.schema';
@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(query: QueryEquipmentDto) {
    const { type, status, page, limit } = query; // ผ่าน Zod มาแล้ว มี default ครบ
    const result = this.items.filter(
      (e) => (!type || e.type === type) && (!status || e.status === status),
    );
    return this.paginate(result, page, limit);
  }

  search(q?: string) {
    const keyword = (q ?? '').toLowerCase();
    const result = this.items.filter((e) => e.name.toLowerCase().includes(keyword));
    return this.paginate(result, 1, 50);
  }

  findOne(id: number) {
    const item = this.items.find((e) => e.id === id);
    if (!item) throw new NotFoundException('equipment not found');
    return item;
  }

  create(dto: CreateEquipmentDto) {
    const item: Equipment = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateEquipmentDto) {
    const item = this.findOne(id);

    // รวมข้อมูลเดิมกับที่แก้ แล้วตรวจกฎทั้งหมดอีกรอบ
    // กันกรณี PATCH แค่ { status: "repair" } ทั้งที่ราคาเดิมไม่ใช่ 0
    const merged = createEquipmentSchema.safeParse({ ...item, ...dto });
    if (!merged.success) {
      throw new BadRequestException(
        merged.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
      );
    }

    Object.assign(item, merged.data);
    return item;
  }

  remove(id: number) {
    const index = this.items.findIndex((e) => e.id === id);
    if (index === -1) throw new NotFoundException('equipment not found');
    this.items.splice(index, 1);
  }

  private paginate(list: Equipment[], page: number, limit: number) {
    const total = list.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    return { data: list.slice(start, start + limit), meta: { page, limit, total, totalPages } };
  }
}