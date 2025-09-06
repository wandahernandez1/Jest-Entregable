import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { HttpException } from '@nestjs/common';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  let mockNoteService: {
    create: jest.Mock;
    findAll: jest.Mock;
  };

  beforeEach(async () => {
    mockNoteService = {
      create: jest.fn(),
      findAll: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [{ provide: NotebooksService, useValue: mockNoteService }],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debería crear una notebook (caso feliz)', async () => {
      const dto = { title: 'Nueva', content: 'Contenido' };
      const res = { id: 1, ...dto };
      mockNoteService.create.mockResolvedValue(res);

      const spy = jest.spyOn(service, 'create');

      const result = await controller.create(dto);

      expect(spy).toHaveBeenCalledWith(dto);
      expect(result).toEqual(res);
    });

    it('debería lanzar HttpException si el service falla', async () => {
      const dto = { title: 'Error', content: 'Falla' };
      mockNoteService.create.mockRejectedValue(new Error('DB error'));

      await expect(controller.create(dto)).rejects.toThrow(HttpException);
    });
  });

  describe('findAll', () => {
    it('debería devolver un array de notebooks (caso feliz)', async () => {
      const res = [{ id: 1, title: 'A', content: 'B' }];
      mockNoteService.findAll.mockResolvedValue(res);

      const spy = jest.spyOn(service, 'findAll');

      const result = await controller.findAll();

      expect(spy).toHaveBeenCalled();
      expect(result).toEqual(res);
    });

    it('debería lanzar HttpException si el service falla', async () => {
      mockNoteService.findAll.mockRejectedValue(new Error('DB error'));

      await expect(controller.findAll()).rejects.toThrow(HttpException);
    });
  });

  it('controller debería estar definido', () => {
    expect(controller).toBeDefined();
  });
});
