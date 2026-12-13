import { z } from 'zod';

const categoryEnum = z.enum(['rice', 'noodle', 'drink', 'dessert']);

const menuBase = z.object({
  name: z.string().trim().min(1).max(120),
  shop: z.string().trim().min(1).max(60),
  category: categoryEnum,
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
});

// กฎข้ามฟิลด์: drink หรือ dessert ต้องไม่เผ็ด
const spicyRule = (d: { category?: string; spicyLevel?: number }) =>
  !(
    (d.category === 'drink' || d.category === 'dessert') &&
    d.spicyLevel !== undefined &&
    d.spicyLevel !== 0
  );

const spicyMessage = {
  message: 'spicyLevel must be 0 when category is drink or dessert',
  path: ['spicyLevel'],
};

export const createMenuSchema = menuBase.refine(spicyRule, spicyMessage);

export const updateMenuSchema = menuBase.partial().refine(spicyRule, spicyMessage);

export const queryMenuSchema = z.object({
  category: categoryEnum.optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateMenuDto = z.infer<typeof createMenuSchema>;
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;
export type QueryMenuDto = z.infer<typeof queryMenuSchema>;