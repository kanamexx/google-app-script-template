// Keep logic in modules that take Apps Script services as injectable arguments so it can be unit tested with node.
function example({ logger = Logger } = {}) {
  logger.log('hello world');
}

if (typeof module !== 'undefined') {
  module.exports = { example };
}
