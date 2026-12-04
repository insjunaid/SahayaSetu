import pino from 'pino';

/**
 * Application logger configured with strict redaction so no PII,
 * cookies, authorization headers, or request bodies are ever logged.
 */
export const logger = pino({
  level: process.env['NODE_ENV'] === 'test' ? 'silent' : 'info',
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'req.body',
      'req.ip',
      '*.password',
      '*.token',
    ],
    remove: true,
  },
});
