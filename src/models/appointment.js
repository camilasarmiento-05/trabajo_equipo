import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['pending','completed','cancelled'], default: 'pending' },
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true }
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);