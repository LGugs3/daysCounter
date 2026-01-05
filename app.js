import 'dotenv/config';
import express from 'express';
import {
    InteractionType,
    InteractionResponseType,
    MessageComponentTypes,
    verifyKeyMiddleware,
} from 'discord-interactions';
import { type } from 'node:os';
import { lastSetDate } from './logic.js';

const app = express();
const PORT = process.env.PORT || 3000;



app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), (req, res) => {
    if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
    }
    
    if (type === InteractionType.APPLICATION_COMMAND) {
        const { name } = data;


        if (name === "countDays") {
            counterName = req.body.data.options[0].value;
            return res.send({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: {
                    flags: InteractionResponseType.IS_COMPONENTS_V2,
                    components: [
                        {
                            type: MessageComponentTypes.TEXT_DISPLAY,
                            content: `Days since last set: ${(new Date() - getCounterDate(counterName)) / (1000 * 3600 * 24)}`
                        }
                    ]
                }
            })
        }
    }

});