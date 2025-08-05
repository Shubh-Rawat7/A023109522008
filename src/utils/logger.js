
const logger = (message, data = null) => {
  // Custom logging middleware
  const timestamp = new Date().toISOString();
  const payload = { timestamp, message, ...(data && { data }) };

  // Simulate sending logs to an API
  console.log('[LOGGED EVENT]', JSON.stringify(payload));
};

export default logger;
