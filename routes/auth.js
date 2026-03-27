const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const { sql } = require("../db");

router.get("/", (req, res) => {
    res.sendFile("login.html", { root: "./views" });
});

router.get("/register", (req, res) => {
    res.sendFile("register.html", { root: "./views" });
});

router.get("/dashboard", (req, res) => {

    if (!req.session.user) {
        return res.redirect("/");
    }

    res.sendFile("dashboard.html", { root: "./views" });
});

router.post("/register", async (req, res) => {

    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    try {

        await sql.query`
        INSERT INTO Userlist (username,password)
        VALUES (${username}, ${hashedPassword})
        `;

        res.redirect("/");

    } catch (err) {
        res.send("User already exists");
    }

});

router.post("/login", async (req, res) => {

    const { username, password } = req.body;

    const result = await sql.query`
        SELECT * FROM UserList WHERE username = ${username} or userid = ${username}
    `;

    if (result.recordset.length === 0) {
        return res.send("User not found");
    }

    const user = result.recordset[0];
    
    //console.log("Input password:", password);
    //console.log("DB password:", user.Password);

    const valid = await bcrypt.compare(password, user.Password);

    if (!valid) {
        return res.send("Invalid password");
    }

    req.session.user = username;

    res.redirect("/dashboard");

});

router.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/");
});

module.exports = router;