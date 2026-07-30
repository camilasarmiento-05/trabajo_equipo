import { Router } from 'express';
import { getPets, createPet } from '../controllers/petController.js';

const router = Router();

router.route('/')
  .get(getPets)
  .post(createPet);

export default router;