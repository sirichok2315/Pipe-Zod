import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';
import { MENU_CATEGORIES } from '../menus.data';

export class CreateMenuDto {
  @IsString()
  @Length(1, 120)
  name!: string;

  @IsString()
  @Length(1, 60)
  shop!: string;

  @IsIn(MENU_CATEGORIES)
  category!: string;

  @IsInt()
  @Min(10)
  @Max(500)
  price!: number;

  @IsInt()
  @Min(0)
  @Max(5)
  spicyLevel!: number;
}