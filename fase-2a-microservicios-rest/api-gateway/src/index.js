// Entry point del API Gateway. Puerto 3000.
// Verifica JWT antes de cada request privado.
// Redirige usando http-proxy-middleware:
//   POST /api/auth/* -> auth-service:3001 (ruta pública, sin JWT)
//   /api/savings/*   -> savings-service:3002 (requiere JWT)
//   /api/goals/*     -> goals-service:3003 (requiere JWT)
//   /api/achievements/* -> achievements-service:3004 (requiere JWT)
//   /api/notifications/* -> notifications-service:3005 (requiere JWT)
