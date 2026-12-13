import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './menus.data';
import { createMenuSchema } from './schema/menus.schema';
import type { CreateMenuDto, UpdateMenuDto, QueryMenuDto } from './schema/menus.schema';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(query: QueryMenuDto) {
    const { category, maxPrice, page, limit } = query;
    const result = this.items.filter(
      (m) =>
        (!category || m.category === category) &&
        (maxPrice === undefined || m.price <= maxPrice),
    );
    return this.paginate(result, page, limit);
  }

  search(q?: string) {
    const keyword = (q ?? '').toLowerCase();
    const result = this.items.filter(
      (m) => m.name.toLowerCase().includes(keyword) || m.shop.toLowerCase().includes(keyword),
    );
    return this.paginate(result, 1, 50);
  }

  findOne(id: number) {
    const item = this.items.find((m) => m.id === id);
    if (!item) throw new NotFoundException('menu not found');
    return item;
  }

  create(dto: CreateMenuDto) {
    const item: Menu = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateMenuDto) {
    const item = this.findOne(id);

    // รวมข้อมูลเดิมกับที่แก้ แล้วตรวจกฎทั้งหมดอีกรอบ (รวม refine)
    const merged = createMenuSchema.safeParse({ ...item, ...dto });
    if (!merged.success) {
      throw new BadRequestException(
        merged.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
      );
    }

    Object.assign(item, merged.data);
    return item;
  }

  remove(id: number) {
    const index = this.items.findIndex((m) => m.id === id);
    if (index === -1) throw new NotFoundException('menu not found');
    this.items.splice(index, 1);
  }

  private paginate(list: Menu[], page: number, limit: number) {
    const total = list.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    return { data: list.slice(start, start + limit), meta: { page, limit, total, totalPages } };
  }
}