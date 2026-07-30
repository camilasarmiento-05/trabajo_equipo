import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  species: { type: String, enum: ['dog','cat','bird','other'], required: true },
  age: Number,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true }
}, { timestamps: true });

export default mongoose.model('Pet', petSchema);