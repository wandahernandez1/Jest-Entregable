// notebooks.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Notebook])],
  controllers: [NotebooksController], // los controladores de este módulo
  providers: [NotebooksService], // los servicios de este módulo
})
export class NotebooksModule {}
