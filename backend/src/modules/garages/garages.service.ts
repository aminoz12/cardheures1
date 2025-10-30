import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateGarageDto } from './dto/create-garage.dto';
import { UpdateGarageDto } from './dto/update-garage.dto';
import { Garage, Prisma } from '@prisma/client';

interface SearchFilters {
  city?: string;
  service?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class GaragesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createGarageDto: CreateGarageDto): Promise<Garage> {
    return this.prisma.garage.create({
      data: createGarageDto,
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        services: true,
      },
    });
  }

  async findAll(filters: SearchFilters = {}) {
    const { city, service, page = 1, limit = 10 } = filters;
    const skip = (page - 1) * limit;

    const where: Prisma.GarageWhereInput = {
      isActive: true,
      ...(city && {
        city: {
          contains: city,
          mode: 'insensitive',
        },
      }),
      ...(service && {
        services: {
          some: {
            name: {
              contains: service,
              mode: 'insensitive',
            },
            isActive: true,
            },
          },
        },
        }),
    };

    const [garages, total] = await Promise.all([
      this.prisma.garage.findMany({
        where,
        skip,
        take: limit,
        include: {
          owner: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
            },
          },
          services: {
            where: { isActive: true },
          },
          reviews: {
            select: {
              rating: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.garage.count({ where }),
    ]);

    const garagesWithAvgRating = garages.map(garage => ({
      ...garage,
      averageRating: garage.reviews.length > 0 
        ? garage.reviews.reduce((sum, review) => sum + review.rating, 0) / garage.reviews.length
        : 0,
      reviews: undefined,
    }));

    return {
      data: garagesWithAvgRating,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const garage = await this.prisma.garage.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        services: {
          where: { isActive: true },
        },
        reviews: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!garage) {
      throw new NotFoundException('Garage not found');
    }

    const averageRating = garage.reviews.length > 0 
      ? garage.reviews.reduce((sum, review) => sum + review.rating, 0) / garage.reviews.length
      : 0;

    return {
      ...garage,
      averageRating,
    };
  }

  async update(id: string, updateGarageDto: UpdateGarageDto): Promise<Garage> {
    const garage = await this.findOne(id);
    if (!garage) {
      throw new NotFoundException('Garage not found');
    }

    return this.prisma.garage.update({
      where: { id },
      data: updateGarageDto,
    });
  }

  async remove(id: string): Promise<void> {
    const garage = await this.findOne(id);
    if (!garage) {
      throw new NotFoundException('Garage not found');
    }

    await this.prisma.garage.delete({
      where: { id },
    });
  }

  async getServices(garageId: string) {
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



