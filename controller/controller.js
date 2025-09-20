import { createUserService } from '../services/userService.js';
export const createUser = (req, res) => {
  const user = createUserService(req.body);
  res.status(201).json({ message: 'User created', data: user });
};
 