import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import {
  createBookingSchema,
  updateBookingSchema,
  queryBookingSchema,
} from './schema/bookings.schema';
import type {
  CreateBookingDto,
  UpdateBookingDto,
  QueryBookingDto,
} from './schema/bookings.schema';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(queryBookingSchema)) query: QueryBookingDto) {
    return this.service.findAll(query);
  }

  @Get('search') // ต้องอยู่ก่อน :id
  search(@Query('q') q?: string) {
    return this.service.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(createBookingSchema)) dto: CreateBookingDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateBookingSchema)) dto: UpdateBookingDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}