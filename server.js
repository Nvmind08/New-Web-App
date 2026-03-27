const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const path = require("path");
const { connectDB } = require("./db");

const app = express();

connectDB();

app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true
}));

app.use(express.static("public"));

const authRoutes = require("./routes/auth");
app.use("/", authRoutes);

app.listen(3000, () => {
    console.log("Server running...");
});