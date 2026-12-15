import { Test, TestingModule } from '@nestjs/testing';
import { PainterController } from './painter.controller';
import { PainterService } from './painter.service';

describe('PainterController', () => {
  let painterController: PainterController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [PainterController],
      providers: [PainterService],
    }).compile();

    painterController = app.get<PainterController>(PainterController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(painterController.getHello()).toBe('Hello World!');
    });
  });
});
