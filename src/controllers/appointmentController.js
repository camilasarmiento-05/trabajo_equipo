import Appointment from '../models/Appointment.js';

export const getAppointments = async (req, res) => {
  const appointments = await Appointment.find()
    .populate({
      path: 'pet',
      populate: { path: 'owner' }
    });

  res.json(appointments);
};

export const createAppointment = async (req, res) => {
  const appointment = await Appointment.create(req.body);
  res.status(201).json(appointment);
};