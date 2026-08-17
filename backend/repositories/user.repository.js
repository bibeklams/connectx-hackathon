import User from "../models/user.js";

export const createUser = (userData) => {
  return User.create(userData);
};

export const findByEmail = (email) => {
  return User.findOne({ email });
};

export const findById = (userId) => {
  return User.findById(userId);
};
