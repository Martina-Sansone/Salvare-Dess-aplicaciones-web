// Entry point del savings-service. Puerto 3002.
// Endpoints:
//   POST /deposit  -> registra un depósito
//   GET  /balance  -> devuelve el saldo actual
//   GET  /history  -> devuelve el historial de movimientos
// Comunicación Paso B: al registrar un depósito publica
// el evento deposit.created en RabbitMQ y responde al usuario
// de inmediato sin esperar a nadie.
