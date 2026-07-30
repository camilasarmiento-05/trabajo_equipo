import Owner from '../models/Owner.js';

export const getOwners = async (req, res) => {
  const owners = await Owner.find();
  res.json(owners);
};

export const createOwner = async (req, res) => {
  const owner = await Owner.create(req.body);
  res.status(201).json(owner);
};