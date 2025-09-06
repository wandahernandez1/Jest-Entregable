import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../app.module';

describe('NotebooksController (integration)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notebooks (GET) debería devolver un array', async () => {
    const response = await request(app.getHttpServer())
      .get('/notebooks')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('/notebooks (POST) debería crear una notebook', async () => {
    const notebook = { title: 'New Notebook', content: 'Some content' };

    const response = await request(app.getHttpServer())
      .post('/notebooks')
      .send(notebook);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe(notebook.title);
    expect(response.body.content).toBe(notebook.content);
  });
});
