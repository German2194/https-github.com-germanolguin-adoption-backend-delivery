import { expect } from 'chai';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';

describe('Batería de Tests Funcionales - Enrutador de Adopciones', () => {

  const nonExistentAdoptionId = '64f1a2b3c4d5e6f7a8b9c000';
  const invalidIdFormat = '123-id-invalido';
  const validPetId = '64f1a2b3c4d5e6f7a8b9c222';

  after(async () => {
    await mongoose.disconnect();
  });

  describe('GET /api/adoptions', () => {
    it('Debería responder con código de estado 200 y un array de registros', async () => {
      const response = await request(app).get('/api/adoptions');
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property('status').that.equals('success');
      expect(response.body.payload).to.be.an('array');
    });
  });

  describe('GET /api/adoptions/:aid', () => {
    it('Debería retornar un estatus 404 si el identificador de adopción no existe', async () => {
      const response = await request(app).get(`/api/adoptions/${nonExistentAdoptionId}`);
      expect(response.status).to.equal(404);
      expect(response.body).to.have.property('error');
    });

    it('Debería capturar el error y retornar 400 ante un formato de ID incorrecto', async () => {
      const response = await request(app).get(`/api/adoptions/${invalidIdFormat}`);
      expect(response.status).to.equal(400);
      expect(response.body).to.have.property('status').that.equals('error');
    });
  });

  describe('POST /api/adoptions/:uid/:aid', () => {
    it('Debería retornar 404 o un error de negocio controlado si el usuario o mascota no existen', async () => {
      const response = await request(app)
        .post(`/api/adoptions/${invalidIdFormat}/${validPetId}`)
        .send();
      expect(response.status).to.be.oneOf([400, 444, 404]);
    });
  });
});
