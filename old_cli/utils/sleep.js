/**
 * Pauses execution for a specified duration.
 * @param {number} ms - Duration in milliseconds.
 * @returns {Promise<void>}
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

module.exports = sleep;
