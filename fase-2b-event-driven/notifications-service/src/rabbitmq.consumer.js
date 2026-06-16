// Conecta a RabbitMQ usando amqplib.
// Crea la cola 'notifications.queue', durable: true.
// Bindea la cola al exchange 'salvare.events' para:
//   - routing key 'achievement.unlocked'
// Al recibir el evento llama a notifications.service.js
// para enviar el email o push notification al usuario.
// Hace ack del mensaje después de procesarlo.
