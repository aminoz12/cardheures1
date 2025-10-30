import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { GaragesService } from './garages.service';
import { CreateGarageDto } from './dto/create-garage.dto';
import { UpdateGarageDto } from './dto/update-garage.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('garages')
export class GaragesController {
  constructor(private readonly garagesService: GaragesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createGarageDto: CreateGarageDto) {
    return this.garagesService.create(createGarageDto);
  }

  @Get()
  findAll(
    @Query('city') city?: string,
    @Query('service') service?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.garagesService.findAll({
      city,
      service,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.garagesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updateGarageDto: UpdateGarageDto) {
    return this.garagesService.update(id, updateGarageDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.garagesService.remove(id);
  }

  @Get(':id/services')
  getServices(@Param('id') id: string) {
    return this.garagesService.getServices(id);
  }
}



