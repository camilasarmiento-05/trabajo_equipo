import { Router } from 'express';
import { getOwners, createOwner } from '../controllers/ownerController.js';

const router = Router();

router.route('/')
  .get(getOwners)
  .post(createOwner);

export default router;