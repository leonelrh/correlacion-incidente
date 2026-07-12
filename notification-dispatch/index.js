const functions = require('@google-cloud/functions-framework');

functions.cloudEvent('notifyAffectedCustomers', (cloudEvent) => {
  try {
    // Decodificar el mensaje recibido desde Pub/Sub
    const data = Buffer.from(
        cloudEvent.data.message.data,
        'base64'
    ).toString('utf8');

    // Convertir el JSON a objeto
    const event = JSON.parse(data);

    console.log('========== NOTIFICATION SERVICE ==========');
    console.log(`Correlation ID : ${event.correlationId}`);
    console.log(`Event ID       : ${event.networkEvent.eventId}`);
    console.log(`Event Type     : ${event.networkEvent.eventType}`);
    console.log(`Severity       : ${event.networkEvent.severity}`);

    // Simulación del envío de notificaciones
    console.log('[NOTIFICATION] 📲 Enviando notificaciones a los clientes afectados...');
    console.log(`[NOTIFICATION] 📍 Zona afectada: ${event.networkEvent.estimatedScope.geographicArea}`);
    console.log(`[NOTIFICATION] 👥 Clientes afectados: ${event.networkEvent.estimatedScope.estimatedCustomersAffected}`);

    console.log(
        `[NOTIFICATION] ✅ Notificaciones enviadas por incidente ` +
        `${event.networkEvent.eventId} ` +
        `(${event.networkEvent.eventType})`
    );

    console.log('[NOTIFICATION] =================================');

  } catch (error) {
    console.error('Error procesando el evento de red:', error);
    throw error;
  }
});