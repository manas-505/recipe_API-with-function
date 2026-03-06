const express = require("express");
const path = require("path");

const app = express();

/* ==============================
   BODY PARSER (VERY IMPORTANT)
================================*/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ==============================
   API ROUTES
================================*/
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/recipes", require("./routes/recipeRoutes"));
app.use("/api/favorites", require("./routes/favoriteRoutes"));
app.use("/api/collections", require("./routes/collectionRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/follow", require("./routes/followRoutes"));
app.use("/api/feed", require("./routes/feedRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

/* ==============================
   SERVE FRONTEND (AFTER ROUTES)
================================*/
app.use(express.static(path.join(__dirname, "../public")));

/* ==============================
   DEFAULT ROUTE
================================*/
app.get("/", (req, res) => {
    res.send("Recipe API Running...");
});

module.exports = app;