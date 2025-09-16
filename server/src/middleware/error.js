export function errorHandler(err, req, res, next) {
  console.error("Error:", err);
  if (err?.name === 'ZodError') {
    return res.status(400).json({ message: 'Validation failed', issues: err.issues });
  }
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Server error' });
}
