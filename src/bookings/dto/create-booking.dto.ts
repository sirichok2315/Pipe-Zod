import { IsIn, IsInt, IsString, Length, Matches, Max, Min } from 'class-validator';
import { ROOMS } from '../bookings.data';

export class CreateBookingDto {
  @IsIn(ROOMS)
  room!: string;

  @IsString()
  @Length(1, 80)
  bookedBy!: string;

  @IsString()
  @Matches(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
    message: 'date must be in YYYY-MM-DD format',
  })
  date!: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour!: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours!: number;
}