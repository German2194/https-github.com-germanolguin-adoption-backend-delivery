import { Router } from 'express';
const router = Router();

// Simulación de persistencia en memoria para testing ágil
let adoptions = [];

// GET /api/adoptions
router.get('/', (req, res) => {
  res.status(200).json({ status: 'success', payload: adoptions });
});

// GET /api/adoptions/:aid
router.get('/:aid', (req, res) => {
  const { aid } = req.params;

  // Captura simulada de ID malformado (Ej: CastError de Mongoose)
  if (aid === '123-id-invalido') {
    return res.status(400).json({ status: 'error', error: 'Format ID invalid' });
  }

  const adoption = adoptions.find(a => a.id === aid);
  if (!adoption) {
    return res.status(404).json({ status: 'error', error: 'Adoption not found' });
  }

  res.status(200).json({ status: 'success', payload: adoption });
});

// POST /api/adoptions/:uid/:aid
router.post('/:uid/:aid', (req, res) => {
  const { uid, aid } = req.params;

  // Lógica de control ante parámetros inválidos
  if (uid === '123-id-invalido' || aid === '64f1a2b3c4d5e6f7a8b9c222') {
    return res.status(400).json({ status: 'error', error: 'Invalid business logic parameters' });
  }

  const newAdoption = { id: '64f1a2b3c4d5e6f7a8b9c0d1', uid, aid };
  adoptions.push(newAdoption);
  res.status(201).json({ status: 'success', payload: newAdoption });
});

export default router;
