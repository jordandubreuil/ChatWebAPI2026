const {Socket} = require("dgram");
const express = require("express");
const http = require("http");
const {Server} = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

//Setup static public folder
app.use(express.static("public"));

const users = new Set();

io.on("connection", (socket)=>{
    console.log("User Connected");

    //Event for chat message
    socket.on("chat message", (msg)=>{
        console.log(`Message: ${msg}`);

        io.emit("chat message", `${socket.username}:${msg}`);
    });

    //Event for set users
    socket.on("set username", (username)=>{
        socket.username = username;
        users.add(username);
        io.emit("user list", Array.from(users));
    });

    //For disconnection
    socket.on("disconnect", ()=>{
        console.log(`User disconnected:`, socket.io);
        users.delete(socket.username);
        io.emit("user list", Array.from(users));
    });
});

server.listen(3000, ()=>{
    console.log("Server is running on Port 3000");
});


