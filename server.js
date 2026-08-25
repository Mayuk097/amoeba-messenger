const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

app.get("/", (req, res) => {
    res.send("AMOEBA Messenger Server is running! 🚀");
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("message", (message) => {
        io.emit("message", message);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

server.listen(process.env.PORT || 3000, "0.0.0.0", () => {
    console.log("AMOEBA Messenger running on port 3000 🚀");
});

