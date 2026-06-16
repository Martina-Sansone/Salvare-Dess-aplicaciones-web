// Entry point del achievements-service. Puerto 3004.
// Endpoints:
//   POST /evaluate -> recibe evento de depósito desde savings-service
//                    y evalúa si el usuario ganó un logro (Paso A)
//   GET  /user     -> devuelve logros obtenidos por el usuario
