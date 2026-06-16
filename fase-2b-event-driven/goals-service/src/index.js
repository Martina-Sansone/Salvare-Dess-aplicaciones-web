// Entry point del goals-service. Puerto 3003.
// Endpoints:
//   POST /           -> crear nueva meta
//   GET  /:id        -> obtener meta por id
//   GET  /:id/progress -> porcentaje de progreso
//   PATCH /:id       -> actualizar meta
// Cuando una meta llega al 100% publica goal.completed en RabbitMQ.
