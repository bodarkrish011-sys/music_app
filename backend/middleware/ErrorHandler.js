const ErrorHandler = (req, res, next) => {
  res.status(500);
  throw new Error("Server Side Error..");
};
