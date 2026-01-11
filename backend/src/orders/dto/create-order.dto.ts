import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({ example: 'Juan Dela Cruz' })
  customerName: string;

  @ApiProperty({ example: 998 })
  totalAmount: number;

  @ApiProperty({ example: 'pending' })
  status: string;
}
