const { sequelize } = require("../config/db");
const UserModel = require("./User");
const StoreModel = require("./Store");
const RatingModel = require("./Rating");

const User = UserModel(sequelize);
const Store = StoreModel(sequelize);
const Rating = RatingModel(sequelize);

// Relations
User.hasOne(Store, { as: "ownedStore", foreignKey: "ownerId" });
Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });

User.hasMany(Rating);
Rating.belongsTo(User);

Store.hasMany(Rating);
Rating.belongsTo(Store);

async function syncDB() {
  await sequelize.sync({ alter: true });
}

module.exports = { sequelize, User, Store, Rating, syncDB };
