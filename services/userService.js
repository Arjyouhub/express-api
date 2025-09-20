let users = [];
export const createUserService = (data) => {
  const user = { id: users.length + 1, ...data };
  users.push(user);
  return user;
};
