const { Sequelize } = require("sequelize");

// SQLite database config
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite", // local file
  logging: false,
});

module.exports = { sequelize };
