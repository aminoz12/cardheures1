import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { Reservation, ReservationStatus, Prisma } from '@prisma/client';

interface ReservationFilters {
  userId?: string;
  garageId?: string;
  status?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class ReservationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createReservationDto: CreateReservationDto & { userId: string }): Promise<Reservation> {
    const { userId, serviceId, garageId, date } = createReservationDto;

    // Verify service exists and belongs to the garage
    const service = await this.prisma.service.findFirst({
      where: {
        id: serviceId,
        garageId,
        isActive: true,
      },
    });

    if (!service) {
      throw new BadRequestException('Service not found or not available');
    }

    // Check for conflicting reservations
    const conflictingReservation = await this.prisma.reservation.findFirst({
      where: {
        garageId,
        date: {
          gte: new Date(date.getTime() - 30 * 60 * 1000), // 30 minutes before
          lte: new Date(date.getTime() + service.duration * 60 * 1000 + 30 * 60 * 1000), // service duration + 30 minutes after
        },
        status: {
          in: [ReservationStatus.PENDING, ReservationStatus.CONFIRMED, ReservationStatus.IN_PROGRESS],
        },
      },
    });

    if (conflictingReservation) {
      throw new BadRequestException('Time slot is not available');
    }

    return this.prisma.reservation.create({
      data: {
        userId,
        garageId,
        serviceId,
        date,
        status: ReservationStatus.PENDING,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        garage: {
          select: {
            id: true,
            name: true,
            address: true,
            city: true,
            phone: true,
            email: true,
          },
        },
        service: {
          select: {
            id: true,
            name: true,
            price: true,
            duration: true,
          },
        },
      },
    });
  }

  async findAll(filters: ReservationFilters = {}) {
    const { userId, garageId, status, page = 1, limit = 10 } = filters;
    const skip = (page - 1) * limit;

    const where: Prisma.ReservationWhereInput = {
      ...(userId && { userId }),
      ...(garageId && { garageId }),
      ...(status && { status: status as ReservationStatus }),
    };

    const [reservations, total] = await Promise.all([
      this.prisma.reservation.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true,
            },
          },
          garage: {
            select: {
              id: true,
              name: true,
              address: true,
              city: true,
            },
          },
          service: {
            select: {
              id: true,
              name: true,
              price: true,
              duration: true,
            },
          },
        },
        orderBy: {
          date: 'desc',
        },
      }),
      this.prisma.reservation.count({ where }),
    ]);

    return {
      data: reservations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findByGarage(garageId: string, filters: Omit<ReservationFilters, 'garageId'> = {}) {
    return this.findAll({
      ...filters,
      garageId,
    });
  }

  async findOne(id: string): Promise<Reservation> {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        garage: {
          select: {
            id: true,
            name: true,
            address: true,
            city: true,
            phone: true,
            email: true,
          },
        },
        service: {
          select: {
            id: true,
            name: true,
            price: true,
            duration: true,
            description: true,
          },
        },
        payment: {
          select: {
            id: true,
            amount: true,
            status: true,
            stripeId: true,
          },
        },
      },
    });

    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    return reservation;
  }

  async update(id: string, updateReservationDto: UpdateReservationDto): Promise<Reservation> {
    const reservation = await this.findOne(id);
    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    return this.prisma.reservation.update({
      where: { id },
      data: updateReservationDto,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        garage: {
          select: {
            id: true,
            name: true,
            address: true,
            city: true,
          },
        },
        service: {
          select: {
            id: true,
            name: true,
            price: true,
            duration: true,
          },
        },
      },
    });
  }

  async updateStatus(id: string, status: string, userId: string): Promise<Reservation> {
    const reservation = await this.findOne(id);
    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    // Check if user is the garage owner or admin
    const garage = await this.prisma.garage.findUnique({
      where: { id: reservation.garageId },
      select: { ownerId: true },
    });

    if (garage.ownerId !== userId) {
      throw new ForbiddenException('You can only update reservations for your own garage');
    }

    return this.prisma.reservation.update({
      where: { id },
      data: { status: status as ReservationStatus },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        garage: {
          select: {
            id: true,
            name: true,
            address: true,
            city: true,
          },
        },
        service: {
          select: {
            id: true,
            name: true,
            price: true,
            duration: true,
          },
        },
      },
    });
  }

  async remove(id: string): Promise<void> {
    const reservation = await this.findOne(id);
    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    await this.prisma.reservation.delete({
      where: { id },
    });
  }
}



