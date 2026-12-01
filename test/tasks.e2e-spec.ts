import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { randomUUID } from 'crypto';
import { AppModule } from '../src/app.module';
import { describe, beforeAll, afterAll, it, expect } from '@jest/globals';

describe('Tasks (e2e)', () => {
  let app: INestApplication;
  const email = `e2e-${randomUUID()}@example.com`;
  const password = 'password123';
  let accessToken;
  let createdTaskId;
  // TODO setup (Bagian C): ketik beforeAll dan afterAll dari TP-4 di sini,
  // dengan isian (a) dan (b) sesuai jawaban TP Anda.

  // TODO tes 401 (Bagian C): ganti baris it.todo di bawah ini dengan tes 401 dari Jurnal.
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      transform: true,
    }));

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /tasks tanpa token menghasilkan 401', async () => {
    await request(app.getHttpServer())
      .get('/tasks')
      .expect(401);
  });

  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
    // TODO: Arrange
    // Buat email unik dan register user untuk mendapatkan access token
  it('POST /auth/register -> 201 berisi accessToken', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password })
      .expect(201);
    expect(res.body.accessToken).toEqual(expect.any(String));
    // expect(res.body.user.email).toBe(email);
  });

  // TODO: Act
  // Kirim GET /tasks menggunakan access token dari hasil register
  it('GET /tasks dengan token -> 200 dan memuat task yang dibuat', async () => {
    const res = await request(app.getHttpServer())
      .get('/tasks')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.some((t: { id: string }) => t.id === createdTaskId)).toBe(true);
  });
});
