import express from "express";
import cookieParser from "cookie-parser";

const app = express();

// Middleware
app.use(cookieParser());

// 1. Create a cookie
app.get("/set-cookie", (req, res) => {

    res.cookie("username", "Loga", {
        httpOnly: true,
        maxAge: 60 * 60 * 1000
    });

    res.send("Cookie stored successfully!");
});

// 2. Read a cookie
app.get("/get-cookie", (req, res) => {

    const username = req.cookies.username;

    res.send(`Welcome ${username}`);
});

// 3. Clear a cookie
app.get("/clear-cookie", (req, res) => {

    res.clearCookie("username");

    res.send("Cookie cleared successfully!");
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
