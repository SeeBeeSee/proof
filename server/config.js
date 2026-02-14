const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  port: process.env.PORT || 3000,
  origin: isProduction ? process.env.origin : "http://localhost:3000",
  rpID: isProduction ? process.env.rp_id : "localhost",
};
