import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Tasks validation (e2e)', () => {
  let app: INestApplication<App>;
  let taskId: string;

  beforeEach(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    const res = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Write tests', description: 'for status' })
      .expect(201);
    taskId = res.body.id;
  });

  afterEach(async () => {
    await app.close();
  });

  it('rejects a status that is not a TaskStatus', () => {
    return request(app.getHttpServer())
      .patch(`/tasks/${taskId}/status`)
      .send({ status: 'apple' })
      .expect(400);
  });

  it('accepts a valid status', async () => {
    const res = await request(app.getHttpServer())
      .patch(`/tasks/${taskId}/status`)
      .send({ status: 'done' })
      .expect(200);
    expect(res.body.status).toBe('done');
  });

  it('rejects a task with an empty title', () => {
    return request(app.getHttpServer())
      .post('/tasks')
      .send({ title: '', description: 'x' })
      .expect(400);
  });
});
