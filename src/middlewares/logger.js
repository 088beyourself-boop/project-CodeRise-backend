import pinoHttp from 'pino-http';

const isDevelopment = process.env.NODE_ENV === 'development';
const sensitiveQueryKeys = new Set([
  'password',
  'token',
  'accesstoken',
  'refreshtoken',
]);

const sanitizeRequestUrl = (requestUrl) => {
  if (!requestUrl?.includes('?')) return requestUrl;

  const url = new URL(requestUrl, 'http://localhost');

  for (const key of url.searchParams.keys()) {
    if (sensitiveQueryKeys.has(key.toLowerCase())) {
      url.searchParams.set(key, '[Redacted]');
    }
  }

  return `${url.pathname}${url.search}`;
};

export const logger = pinoHttp({
  transport: isDevelopment
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      }
    : undefined,
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'req.headers["x-api-key"]',
      'res.headers["set-cookie"]',
      'req.body.password',
      'req.body.token',
      'req.body.accessToken',
      'req.body.refreshToken',
      'req.query.password',
      'req.query.token',
      'req.query.accessToken',
      'req.query.refreshToken',
      'req.params.token',
      'res.body.password',
      'res.body.token',
      'res.body.accessToken',
      'res.body.refreshToken',
    ],
    censor: '[Redacted]',
  },
  serializers: {
    req(request) {
      return {
        ...request,
        url: sanitizeRequestUrl(request.url),
      };
    },
  },
});
