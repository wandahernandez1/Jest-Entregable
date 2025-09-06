import {
  Controller,
  Get,
  Post,
  Body,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';

@Controller('notebooks')
export class NotebooksController {
  private readonly logger = new Logger(NotebooksController.name);

  constructor(private readonly notebooksService: NotebooksService) {}

  @Get()
  async findAll(): Promise<Notebook[]> {
    try {
      return await this.notebooksService.findAll();
    } catch (error) {
      this.logger.error('Error in findAll', error.stack);
      throw new HttpException(
        'Error retrieving notebooks',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post()
  async create(
    @Body() createNotebookDto: CreateNotebookDto,
  ): Promise<Notebook> {
    try {
      return await this.notebooksService.create(createNotebookDto);
    } catch (error) {
      this.logger.error('Error in create', error.stack);
      throw new HttpException(
        'Error creating notebook',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
