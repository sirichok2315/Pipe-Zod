import { z } from 'zod';

const typeEnum = z.enum(['camera', 'laptop', 'sensor', 'projector']);
const statusEnum = z.enum(['available', 'borrowed', 'repair']);

// schema พื้นฐาน (ยังไม่ใส่ refine)
const equipmentBase = z.object({
  name: z.string().trim().min(1).max(120),
  type: typeEnum,
  status: statusEnum,
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

// กฎข้ามฟิลด์: ถ้า status = repair ราคาต้องเป็น 0
const repairRule = (d: { status?: string; pricePerDay?: number }) =>
  !(d.status === 'repair' && d.pricePerDay !== undefined && d.pricePerDay !== 0);

const repairMessage = {
  message: 'pricePerDay must be 0 when status is repair',
  path: ['pricePerDay'],
};

export const createEquipmentSchema = equipmentBase.refine(repairRule, repairMessage);

export const updateEquipmentSchema = equipmentBase.partial().refine(repairRule, repairMessage);

// Query String ของ GET /v1/equipments
export const queryEquipmentSchema = z.object({
  type: typeEnum.optional(),
  status: statusEnum.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateEquipmentDto = z.infer<typeof createEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof updateEquipmentSchema>;
export type QueryEquipmentDto = z.infer<typeof queryEquipmentSchema>;