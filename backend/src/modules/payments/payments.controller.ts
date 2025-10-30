import { Controller, Post, Body, Res, HttpStatus, Headers, RawBodyRequest, Req, UseGuards } from '@nestjs/common';
import { Response, Request } from 'express';
import { PaymentsService } from './payments.service';
import { CreateCheckoutSessionDto } from './dto/create-checkout-session.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-checkout-session')
  @UseGuards(JwtAuthGuard)
  async createCheckoutSession(
    @Body() createCheckoutSessionDto: CreateCheckoutSessionDto,
    @Req() req: any,
    @Res() res: Response,
  ) {
    try {
      const session = await this.paymentsService.createCheckoutSession(
        createCheckoutSessionDto,
        req.user.id,
      );

      return res.status(HttpStatus.OK).json({
        sessionId: session.id,
        url: session.url,
      });
    } catch (error) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: error.message,
      });
    }
  }

  @Post('webhook')
  async handleWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string,
    @Res() res: Response,
  ) {
    try {
      await this.paymentsService.handleWebhook(req.rawBody, signature);
      return res.status(HttpStatus.OK).json({ received: true });
    } catch (error) {
      console.error('Webhook error:', error);
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: error.message,
      });
    }
  }

  @Post('create-payment-intent')
  @UseGuards(JwtAuthGuard)
  async createPaymentIntent(
    @Body() createCheckoutSessionDto: CreateCheckoutSessionDto,
    @Req() req: any,
    @Res() res: Response,
  ) {
    try {
      const paymentIntent = await this.paymentsService.createPaymentIntent(
        createCheckoutSessionDto,
        req.user.id,
      );

      return res.status(HttpStatus.OK).json({
        clientSecret: paymentIntent.client_secret,
      });
    } catch (error) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: error.message,
      });
    }
  }
}


