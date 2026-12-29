import * as crypto from "node:crypto";

import Interview from "./schema.js";

export const createRoom = async (req, res) => {
    try{
        const roomName = req.body.name;
        const length = 6
        const roomId = crypto.randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length);

        const interview = new Interview({
            roomId,
            roomName
        });

        const newInterview = await interview.save();

        return res.status(200).send("Room created");
    } catch (error) {
    console.error("Error creating room:", error);
    return res.status(500).send("Error creating room");
    }
};

