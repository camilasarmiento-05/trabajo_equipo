import Pet from '../models/Pet.js';

export const getPets = async (req, res) => {
  const pets = await Pet.find().populate('owner');
  res.json(pets);
};

export const createPet = async (req, res) => {
  const pet = await Pet.create(req.body);
  res.status(201).json(pet);
};