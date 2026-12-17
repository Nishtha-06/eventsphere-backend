
const generateTicketId = () => {
  return `TKT-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
};

module.exports = generateTicketId;

//TKT-1797425400123-456
//Date.now(): Adds the current timestamp in milliseconds.