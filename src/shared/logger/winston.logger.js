const { createLogger, format, transports } = require('winston');

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.errors({ stack: true }),
    format.splat(),
    format.json()
  ),
  defaultMeta: { service: 'student-care-v3' },
  transports: [
    // Error logs file
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    // Combined logs file
    new transports.File({ filename: 'logs/combined.log' })
  ]
});

// Agar production mein nahi hain toh console par bhi print karein
if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new transports.Console({
      format: format.combine(format.colorize(), format.simple())
    })
  );
}

module.exports = logger;