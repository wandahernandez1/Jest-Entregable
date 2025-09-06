import * as request from 'supertest';
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';

describe('Notebooks (E2E)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notebooks (POST) crea y devuelve el notebook', async () => {
    const dto = { title: 'E2E ' + Date.now(), content: 'Contenido E2E' };

    const res = await request(app.getHttpServer())
      .post('/notebooks')
      .send(dto)
      .expect(201);

    expect(res.body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        title: dto.title,
        content: dto.content,
      }),
    );
  });

  it('/notebooks (GET) incluye el creado', async () => {
    const res = await request(app.getHttpServer())
      .get('/notebooks')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        title: expect.any(String),
      }),
    );
  });
});
