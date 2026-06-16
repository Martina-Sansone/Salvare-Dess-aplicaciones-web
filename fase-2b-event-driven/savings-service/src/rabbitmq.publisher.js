// Conecta a RabbitMQ usando amqplib.
// Crea el exchange 'salvare.events' de tipo topic, durable: true.
// Exporta función connect() y función publish(routingKey, data).
// Eventos que publica este servicio:
//   'deposit.created' con payload { userId, amount, timestamp }
