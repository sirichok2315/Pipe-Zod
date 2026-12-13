export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const EQUIPMENT_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
export const EQUIPMENT_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS 90D', type: 'camera', status: 'available', pricePerDay: 500, year: 2565 },
  { id: 2, name: 'MacBook Pro 14', type: 'laptop', status: 'borrowed', pricePerDay: 800, year: 2566 },
  { id: 3, name: 'Temperature Sensor', type: 'sensor', status: 'available', pricePerDay: 100, year: 2564 },
  { id: 4, name: 'Epson Projector', type: 'projector', status: 'repair', pricePerDay: 300, year: 2560 },
  { id: 5, name: 'Sony A7 III', type: 'camera', status: 'borrowed', pricePerDay: 900, year: 2567 },
  { id: 6, name: 'Dell XPS 13', type: 'laptop', status: 'available', pricePerDay: 600, year: 2565 },
  { id: 7, name: 'Humidity Sensor', type: 'sensor', status: 'repair', pricePerDay: 120, year: 2562 },
  { id: 8, name: 'BenQ Projector', type: 'projector', status: 'available', pricePerDay: 350, year: 2566 },
  { id: 9, name: 'GoPro Hero 11', type: 'camera', status: 'available', pricePerDay: 400, year: 2568 },
  { id: 10, name: 'Lenovo ThinkPad', type: 'laptop', status: 'borrowed', pricePerDay: 550, year: 2567 },
];