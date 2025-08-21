const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("User", {
    name: {
      type: DataTypes.STRING(60),
      allowNull: false,
      validate: { len: [20, 60] }, // 20–60 chars
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING(400) },
    role: {
      type: DataTypes.ENUM("ADMIN", "USER", "OWNER"),
      defaultValue: "USER",
    },
  });
};
