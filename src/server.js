const app = require("./app");
const sequelize = require("./config/database");

/* LOAD ALL MODEL ASSOCIATIONS */
require("./models");

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
    console.log("Database Connected");

    app.listen(PORT, () =>
        console.log(`Server running on ${PORT}`)
    );
});