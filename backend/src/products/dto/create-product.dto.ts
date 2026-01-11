import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Pikbuy T-Shirt' })
  name: string;

  @ApiProperty({ example: 499 })
  price: number;

  @ApiProperty({ example: 20 })
  stock: number;
}
