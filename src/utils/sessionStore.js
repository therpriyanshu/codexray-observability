// Optional if using JWT, otherwise in-memory session store
const sessions = new Map();

exports.addSession = (token, user) => sessions.set(token, user);
exports.validateSession = (token) => sessions.has(token);
exports.removeSession = (token) => sessions.delete(token);
