const userService = require('../services/userService');
const AppError = require('../utils/AppError');
const { success } = require('../utils/response');

const getUsers = async (req, res, next) => {
  const users = await userService.getAllUsers();
  res.json(success(users));
};

const createUser = async (req, res, next) => {
  const { name, email } = req.body;
  if (!name || !email)
    return next(new AppError('Name and email are required', 400));

  const user = await userService.createUser({ name, email });
  res.status(201).json(success(user));
};

module.exports = { getUsers, createUser };
