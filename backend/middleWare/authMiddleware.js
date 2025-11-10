export const getUserFromToken = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return next();
  const [id, role] = auth.split(":");
  req.user = { id, role };
  next();
};
