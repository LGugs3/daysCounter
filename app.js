import 'dotenv/config';
import express from 'express';
import {
    InteractionType,
    InteractionResponseType,
    InteractionResponseFlags,
    MessageComponentTypes,
    verifyKeyMiddleware,
} from 'discord-interactions';
import { getCounterDate, addCounter, listCounters } from './logic.js';

const app = express();
const PORT = process.env.PORT || 3000;



app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), (req, res) => {
    const { id, type, data } = req.body;

    if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
    }
    
    

    if (type === InteractionType.APPLICATION_COMMAND) {

        if (data.name === 'test') {
            // Send a message into the channel where command was triggered from
            return res.send({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: {
                flags: InteractionResponseFlags.IS_COMPONENTS_V2,
                components: [
                    {
                    type: MessageComponentTypes.TEXT_DISPLAY,
                    // Fetches a random emoji to send from a helper function
                    content: `hello world`
                    }
                ]
                },
            });
        }

        if (data.name === "get_counter") {
            console.log(data);
            console.log("current counters:", listCounters());

            let counterName = data.options[0].value;

            let counterDate = getCounterDate(counterName);
            let responseText = "";
            if (!counterDate) {
                responseText = "Invalid counter name.";
            } else {
                responseText = `Days since ${counterName} was last set: ${Math.floor(Number((new Date() - counterDate) / (1000 * 3600 * 24)))}`;
            }
            
            console.log(responseText);
            return res.send({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: {
                    flags: InteractionResponseFlags.IS_COMPONENTS_V2,
                    components: [
                        {
                            type: MessageComponentTypes.TEXT_DISPLAY,
                            content: `${responseText}`
                        }
                    ]
                }
            })
        }

        if (data.name === "set_counter") {
            console.log(data);

            let counterName = data.options[0].value;
            let counterDate = data.options[1].value;

            let success = addCounter(counterName, new Date(counterDate));
            let response = "";
            if (!success) {
                response = "Counter assignment failed.";
            }
            else {
                response = `Counter ${counterName} date set to ${counterDate}.`;
            }
            console.log(response);

            return res.send({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: {
                    flags: InteractionResponseFlags.IS_COMPONENTS_V2,
                    components: [
                        {
                            type: MessageComponentTypes.TEXT_DISPLAY,
                            content: `${response}`
                        }
                    ]
                }
            })

        }

        if (data.name === "inc_counter") {
            let counterName = data.options[0].value;
            let incAmount = data.options[1].value;

            let success = incrementCounter(counterName, incAmount);
        }

        console.error(`unknown command: ${data.name}`);
        return res.status(400).json({ error: 'unknown command' });
    }

    console.error('unknown interaction type', type);
    return res.status(400).json({ error: 'unknown interaction type' });

});

app.listen(PORT, () => {
    console.log('Listening on port', PORT);
});