export type Room = 'R301' | 'R302' | 'R401' | 'R402';

export interface Booking {
  id: number;
  room: Room;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const ROOMS: Room[] = ['R301', 'R302', 'R401', 'R402'];

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai', date: '2026-12-10', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'Malee', date: '2026-12-10', startHour: 13, hours: 1 },
  { id: 3, room: 'R302', bookedBy: 'Anan', date: '2026-12-11', startHour: 10, hours: 3 },
  { id: 4, room: 'R401', bookedBy: 'Somsri', date: '2026-12-11', startHour: 8, hours: 2 },
  { id: 5, room: 'R402', bookedBy: 'Prasert', date: '2026-12-12', startHour: 14, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'Malee', date: '2026-12-12', startHour: 9, hours: 1 },
  { id: 7, room: 'R401', bookedBy: 'Kanda', date: '2026-12-13', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'Somchai', date: '2026-12-13', startHour: 11, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Wichai', date: '2026-12-14', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'Ploy', date: '2026-12-14', startHour: 18, hours: 1 },
];