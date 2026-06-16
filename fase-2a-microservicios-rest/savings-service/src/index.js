// Entry point del savings-service. Puerto 3002.
// Endpoints:
//   POST /deposit  -> registra un depósito
//   GET  /balance  -> devuelve el saldo actual
//   GET  /history  -> devuelve el historial de movimientos
// Comunicación Paso A: al registrar un depósito llama por HTTP
// a achievements-service:3004/evaluate y espera la respuesta.
