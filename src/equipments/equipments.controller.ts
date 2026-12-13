import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import {
  createEquipmentSchema,
  updateEquipmentSchema,
  queryEquipmentSchema,
} from './schema/equipments.schema';
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
  QueryEquipmentDto,
} from './schema/equipments.schema';

@Controller('equipments')
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(queryEquipmentSchema)) query: QueryEquipmentDto) {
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
  create(@Body(new ZodValidationPipe(createEquipmentSchema)) dto: CreateEquipmentDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}