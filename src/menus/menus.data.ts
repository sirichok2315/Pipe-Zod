export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const MENU_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับ', shop: 'ครัวป้าแดง', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ไก่ตอนเจ๊อ้วน', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 3, name: 'ก๋วยเตี๋ยวต้มยำ', shop: 'ก๋วยเตี๋ยวลุงชาติ', category: 'noodle', price: 55, spicyLevel: 4 },
  { id: 4, name: 'ผัดซีอิ๊ว', shop: 'ครัวป้าแดง', category: 'noodle', price: 50, spicyLevel: 0 },
  { id: 5, name: 'ชาเย็น', shop: 'เครื่องดื่มน้องฟ้า', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 6, name: 'กาแฟโบราณ', shop: 'เครื่องดื่มน้องฟ้า', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 7, name: 'บัวลอย', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 9, name: 'ส้มตำไทย', shop: 'ส้มตำป้าหน่อย', category: 'rice', price: 40, spicyLevel: 5 },
  { id: 10, name: 'ก๋วยเตี๋ยวเรือ', shop: 'ก๋วยเตี๋ยวลุงชาติ', category: 'noodle', price: 45, spicyLevel: 2 },
];