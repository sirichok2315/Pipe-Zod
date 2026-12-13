import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { MenusService } from './menus.service';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import {
  createMenuSchema,
  updateMenuSchema,
  queryMenuSchema,
} from './schema/menus.schema';
import type {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenuDto,
} from './schema/menus.schema';

@Controller('menus')
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(queryMenuSchema)) query: QueryMenuDto) {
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
  create(@Body(new ZodValidationPipe(createMenuSchema)) dto: CreateMenuDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}