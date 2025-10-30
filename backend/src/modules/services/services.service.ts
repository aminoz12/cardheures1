import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { Service, Prisma } from '@prisma/client';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createServiceDto: CreateServiceDto): Promise<Service> {
    return this.prisma.service.create({
      data: createServiceDto,
      include: {
        garage: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });
  }

  async findAll(): Promise<Service[]> {
    return this.prisma.service.findMany({
      where: { isActive: true },
      include: {
        garage: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string): Promise<Service> {
    const service = await this.prisma.service.findUnique({
      where: { id },
      include: {
        garage: {
          select: {
            id: true,
            name: true,
            city: true,
            address: true,
            phone: true,
            email: true,
          },
        },
      },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    return service;
  }

  async update(id: string, updateServiceDto: UpdateServiceDto): Promise<Service> {
    const service = await this.findOne(id);
    if (!service) {
      throw new NotFoundException('Service not found');
    }

    return this.prisma.service.update({
      where: { id },
      data: updateServiceDto,
      include: {
        garage: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });
  }

  async remove(id: string): Promise<void> {
    const service = await this.findOne(id);
    if (!service) {
      throw new NotFoundException('Service not found');
    }

    await this.prisma.service.delete({
      where: { id },
    });
  }

  async findByGarage(garageId: string): Promise<Service[]> {
    return this.prisma.service.findMany({
      where: {
        garageId,
        isActive: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }
}



