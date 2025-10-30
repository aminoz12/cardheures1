import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateCheckoutSessionDto } from './dto/create-checkout-session.dto';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private readonly prisma: PrismaService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
      apiVersion: '2023-10-16',
    });
  }

  async createCheckoutSession(createCheckoutSessionDto: CreateCheckoutSessionDto, userId: string) {
    const { reservationId } = createCheckoutSessionDto;

    // Get reservation details
    const reservation = await this.prisma.reservation.findUnique({
      where: { id: reservationId },
      include: {
        user: true,
        garage: true,
        service: true,
      },
    });

    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    if (reservation.userId !== userId) {
      throw new BadRequestException('You can only pay for your own reservations');
    }

    // Check if payment already exists
    const existingPayment = await this.prisma.payment.findUnique({
      where: { reservationId },
    });

    if (existingPayment && existingPayment.status === 'COMPLETED') {
      throw new BadRequestException('Payment already completed');
    }

    // Create or update payment record
    const payment = await this.prisma.payment.upsert({
      where: { reservationId },
      update: {},
      create: {
        userId,
        reservationId,
        amount: reservation.service.price,
        currency: 'EUR',
        status: 'PENDING',
      },
    });

    // Create Stripe checkout session
    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: `${reservation.service.name} at ${reservation.garage.name}`,
              description: `Service: ${reservation.service.name}\nGarage: ${reservation.garage.name}\nDate: ${reservation.date.toISOString()}`,
            },
            unit_amount: Math.round(reservation.service.price * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:3001'}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:3001'}/payment/cancel`,
      metadata: {
        reservationId,
        userId,
        paymentId: payment.id,
      },
    });

    // Update payment with session ID
    await this.prisma.payment.update({
      where: { id: payment.id },
      data: { stripeSession: session.id },
    });

    return session;
  }

  async createPaymentIntent(createCheckoutSessionDto: CreateCheckoutSessionDto, userId: string) {
    const { reservationId } = createCheckoutSessionDto;

    // Get reservation details
    const reservation = await this.prisma.reservation.findUnique({
      where: { id: reservationId },
      include: {
        user: true,
        garage: true,
        service: true,
      },
    });

    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    if (reservation.userId !== userId) {
      throw new BadRequestException('You can only pay for your own reservations');
    }

    // Create payment intent
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: Math.round(reservation.service.price * 100),
      currency: 'eur',
      metadata: {
        reservationId,
        userId,
      },
    });

    return paymentIntent;
  }

  async handleWebhook(rawBody: Buffer, signature: string) {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    
    if (!webhookSecret) {
      throw new BadRequestException('Webhook secret not configured');
    }

    let event: Stripe.Event;

    try {
      event = this.stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    } catch (err) {
      throw new BadRequestException(`Webhook signature verification failed: ${err.message}`);
    }

    switch (event.type) {
      case 'checkout.session.completed':
        await this.handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
        break;
      case 'payment_intent.succeeded':
        await this.handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
      case 'payment_intent.payment_failed':
        await this.handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent);
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  }

  private async handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
    const { reservationId, paymentId } = session.metadata;

    if (!reservationId || !paymentId) {
      console.error('Missing metadata in checkout session:', session.id);
      return;
    }

    // Update payment status
    await this.prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'COMPLETED',
        stripeId: session.payment_intent as string,
      },
    });

    // Update reservation status
    await this.prisma.reservation.update({
      where: { id: reservationId },
      data: { status: 'CONFIRMED' },
    });

    console.log(`Payment completed for reservation ${reservationId}`);
  }

  private async handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
    const { reservationId, userId } = paymentIntent.metadata;

    if (!reservationId || !userId) {
      console.error('Missing metadata in payment intent:', paymentIntent.id);
      return;
    }

    // Find and update payment
    const payment = await this.prisma.payment.findFirst({
      where: {
        reservationId,
        userId,
      },
    });

    if (payment) {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: 'COMPLETED',
          stripeId: paymentIntent.id,
        },
      });

      // Update reservation status
      await this.prisma.reservation.update({
        where: { id: reservationId },
        data: { status: 'CONFIRMED' },
      });
    }

    console.log(`Payment intent succeeded for reservation ${reservationId}`);
  }

  private async handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
    const { reservationId, userId } = paymentIntent.metadata;

    if (!reservationId || !userId) {
      console.error('Missing metadata in payment intent:', paymentIntent.id);
      return;
    }

    // Find and update payment
    const payment = await this.prisma.payment.findFirst({
      where: {
        reservationId,
        userId,
      },
    });

    if (payment) {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: 'FAILED',
          stripeId: paymentIntent.id,
        },
      });
    }

    console.log(`Payment intent failed for reservation ${reservationId}`);
  }
}


