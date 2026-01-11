import { Test, TestingModule } from '@nestjs/testing';
import { CartController } from './cart.controller';
import { CartService, CartItem } from './cart.service';

describe('CartController', () => {
  let controller: CartController;
  let service: CartService;

  const mockCartItem: CartItem = {
    productId: 1,
    name: 'Test Product',
    price: 100,
    quantity: 2,
    total: 200,
  };

  const mockCartService = {
    add: jest.fn(),
    getCart: jest.fn(),
    clearCart: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartController],
      providers: [
        {
          provide: CartService,
          useValue: mockCartService,
        },
      ],
    }).compile();

    controller = module.get<CartController>(CartController);
    service = module.get<CartService>(CartService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('add()', () => {
    it('should add a product to the cart', async () => {
      mockCartService.add.mockResolvedValue(mockCartItem);

      const result = await controller.add({
        productId: 1,
        quantity: 2,
      });

      expect(service.add).toHaveBeenCalledWith(1, 2);
      expect(result).toEqual(mockCartItem);
    });
  });

  describe('getCart()', () => {
    it('should return cart items', () => {
      mockCartService.getCart.mockReturnValue([mockCartItem]);

      const result = controller.getCart();

      expect(service.getCart).toHaveBeenCalled();
      expect(result).toEqual([mockCartItem]);
    });
  });
});
