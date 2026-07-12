const functions = require('@google-cloud/functions-framework');

functions.cloudEvent('processNetworkEvent', (cloudEvent) => {
  try {
    // Decodificar el mensaje recibido desde Pub/Sub
    const data = Buffer.from(
        cloudEvent.data.message.data,
        'base64'
    ).toString('utf8');

    // Convertir el JSON a objeto
    const event = JSON.parse(data);

    // Registrar la información recibida
    console.log('===== NETWORK EVENT RECEIVED =====');
    console.log(`Correlation ID : ${event.correlationId}`);
    console.log(`Event ID       : ${event.networkEvent.eventId}`);
    console.log(`Event Type     : ${event.networkEvent.eventType}`);
    console.log(`Severity       : ${event.networkEvent.severity}`);
    console.log(`Reported By    : ${event.networkEvent.reportedBy}`);
    console.log(`Timestamp      : ${event.networkEvent.eventTimestamp}`);
    console.log(`Source System  : ${event.sourceSystem}`);

    console.log('Affected Infrastructure:');
    console.log(`Nodes          : ${event.networkEvent.affectedInfrastructure.nodeIds.join(', ')}`);
    console.log(`CTOs           : ${event.networkEvent.affectedInfrastructure.ctoIds.join(', ')}`);
    console.log(`Fiber Segments : ${event.networkEvent.affectedInfrastructure.fiberSegmentIds.join(', ')}`);
    console.log(`OLTs           : ${event.networkEvent.affectedInfrastructure.oltIds.join(', ')}`);

    console.log('Estimated Scope:');
    console.log(`Area           : ${event.networkEvent.estimatedScope.geographicArea}`);
    console.log(`Customers      : ${event.networkEvent.estimatedScope.estimatedCustomersAffected}`);

    // Aquí iría la lógica de negocio
    // - Actualizar estado de la red
    // - Crear incidente
    // - Notificar otros sistemas
    // - Persistir en Firestore o BigQuery
    // etc.

  } catch (error) {
    console.error('Error procesando el evento de red:', error);
    throw error;
  }
});