export function notFoundHandler(req, res, next) {
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(404).json({ status: 'error', message: 'Ruta no encontrada' });
  }
  res.status(404).render('notfound', { message: 'Página no encontrada' });
}

export function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err);
  const message = err?.message || 'Error interno del servidor';
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(500).json({ status: 'error', message });
  }
  res.status(500).render('error', { message });
}
