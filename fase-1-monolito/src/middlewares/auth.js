// Verifica el JWT del header Authorization.
// Si es válido, adjunta { userId, role } a req.user y llama a next().
// Si no es válido, responde 401.
