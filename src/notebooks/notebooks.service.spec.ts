import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';

describe('NotebooksService', () => {
  let service: NotebooksService;

  const mockNotebookRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: mockNotebookRepository,
        },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debería crear y guardar una notebook', async () => {
      const dto = { title: 'Nueva', content: 'Contenido' };
      const entity = { id: 1, ...dto };

      mockNotebookRepository.create.mockReturnValue(entity);
      mockNotebookRepository.save.mockResolvedValue(entity);

      const result = await service.create(dto);

      expect(mockNotebookRepository.create).toHaveBeenCalledWith(dto);
      expect(mockNotebookRepository.save).toHaveBeenCalledWith(entity);
      expect(result).toEqual(entity);
    });

    it('debería lanzar error si save falla', async () => {
      const dto = { title: 'Falla', content: 'Contenido' };

      mockNotebookRepository.create.mockReturnValue(dto);
      mockNotebookRepository.save.mockRejectedValue(new Error('DB error'));

      await expect(service.create(dto)).rejects.toThrow('DB error');
    });
  });

  describe('findAll', () => {
    it('debería devolver un array de notebooks', async () => {
      const notebooks = [{ id: 1, title: 'A', content: 'B' }];
      mockNotebookRepository.find.mockResolvedValue(notebooks);

      const result = await service.findAll();

      expect(mockNotebookRepository.find).toHaveBeenCalled();
      expect(result).toEqual(notebooks);
    });

    it('debería lanzar error si find falla', async () => {
      mockNotebookRepository.find.mockRejectedValue(new Error('DB error'));

      await expect(service.findAll()).rejects.toThrow('DB error');
    });
  });

  it('service debería estar definido', () => {
    expect(service).toBeDefined();
  });
});
