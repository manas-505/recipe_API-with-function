const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true
    },
    password: {
        type: DataTypes.STRING
    },
    bio: DataTypes.TEXT,
    profileImage: DataTypes.STRING,
    role: {
        type: DataTypes.ENUM("user","admin"),
        defaultValue: "user"
    },
    isBanned:{
        type:DataTypes.BOOLEAN,
        defaultValue:false
    }
});

module.exports = User;