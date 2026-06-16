// Verifica el JWT del header Authorization.
// Si es válido, adjunta x-user-id y x-role como headers
// al request proxeado para que el servicio destino los use.
// Si no es válido, responde 401.
