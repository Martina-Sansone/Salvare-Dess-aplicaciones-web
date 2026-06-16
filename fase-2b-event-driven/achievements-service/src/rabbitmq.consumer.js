// Conecta a RabbitMQ usando amqplib.
// Crea la cola 'achievements.queue', durable: true.
// Bindea la cola al exchange 'salvare.events' para:
//   - routing key 'deposit.created'
//   - routing key 'goal.completed'
// Al recibir un evento llama a achievements.service.js
// para evaluar si corresponde un logro.
// Hace ack del mensaje después de procesarlo.
