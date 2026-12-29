import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import server from "./lib/socket.js";
import { connectToDatabase } from "./lib/db.js";

const PORT = process.env.PORT || 4200;
const SOCKET_PORT = process.env.SOCKET_PORT || 4300;
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/', (_ , res) => {
    return res.status(200).send("Server is running");
});

app.listen(PORT, async () => {
    await connectToDatabase();
    console.log("API Server started at %s",PORT);
});
server.listen(SOCKET_PORT, () => console.log("Socket Server started at %s",SOCKET_PORT));