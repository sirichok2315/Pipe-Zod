import { z } from 'zod';

const roomEnum = z.enum(['R301', 'R302', 'R401', 'R402']);

// ตรวจว่าเป็นวันที่มีอยู่จริงตามปฏิทิน
const isRealDate = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === mo - 1 &&
    dt.getUTCDate() === d
  );
};

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be in YYYY-MM-DD format')
  .refine(isRealDate, { message: 'date must be a real calendar date' });

const bookingBase = z.object({
  room: roomEnum,
  bookedBy: z.string().trim().min(1).max(80),
  date: dateString,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

// กฎข้ามฟิลด์: เวลาสิ้นสุดต้องไม่เกิน 20
const endTimeRule = (d: { startHour?: number; hours?: number }) =>
  d.startHour === undefined ||
  d.hours === undefined ||
  d.startHour + d.hours <= 20;

const endTimeMessage = {
  message: 'startHour + hours must not exceed 20',
  path: ['hours'],
};

export const createBookingSchema = bookingBase.refine(endTimeRule, endTimeMessage);

export const updateBookingSchema = bookingBase.partial().refine(endTimeRule, endTimeMessage);

export const queryBookingSchema = z.object({
  room: roomEnum.optional(),
  date: dateString.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateBookingDto = z.infer<typeof createBookingSchema>;
export type UpdateBookingDto = z.infer<typeof updateBookingSchema>;
export type QueryBookingDto = z.infer<typeof queryBookingSchema>;