import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { ApiTags, ApiBody } from '@nestjs/swagger';

@ApiTags('Cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @ApiBody({
    schema: {
      properties: {
        productId: { type: 'number' },
        quantity: { type: 'number' },
      },
    },
  })
  add(@Body() body: { productId: number; quantity: number }) {
    return this.cartService.add(body.productId, body.quantity);
  }

  @Get()
  findAll() {
    return this.cartService.findAll();
  }

  @Patch(':productId')
  update(@Param('productId') productId: string, @Body() body: { quantity: number }) {
    return this.cartService.update(+productId, body.quantity);
  }

  @Delete(':productId')
  remove(@Param('productId') productId: string) {
    return this.cartService.remove(+productId);
  }

  @Post('clear')
  clear() {
    return this.cartService.clear();
  }
}
