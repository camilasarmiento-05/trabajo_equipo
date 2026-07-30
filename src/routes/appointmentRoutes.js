import { Router } from 'express';
import { getAppointments, createAppointment } from '../controllers/appointmentController.js';

const router = Router();

router.route('/')
  .get(getAppointments)
  .post(createAppointment);

export default router;