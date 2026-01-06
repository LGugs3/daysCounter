import 'dotenv/config';
import express, { response } from 'express';
import {
    InteractionType,
    InteractionResponseType,
    InteractionResponseFlags,
    MessageComponentTypes,
    verifyKeyMiddleware,
} from 'discord-interactions';
import { getCounterDate,
    addCounter,
    listCounters,
    getCounterValue,
    setCounterValue,
    stringifyCounters,
    loadCountersFromJSON,
    removeCounter,
    setCounterDate,
} from './logic.js';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 3000;
const COUNTERS_FILE_PATH = './counters.json';

function saveCountersToFile() {
    fs.writeFile(COUNTERS_FILE_PATH, stringifyCounters(), function (err) {
        if (err) {
            console.log(error);
        }
    });
}

function loadJSON() {
    fs.readFile(COUNTERS_FILE_PATH, 'utf8', (err, data) => {
        if (err) {
            console.log("No existing counters file found, starting fresh.");
        } else {
            loadCountersFromJSON(data);
            console.log("Loaded counters from file:", listCounters());
        }
    });
}

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), (req, res) => {
    const { id, type, data } = req.body;

    if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
    }
    

    if (type === InteractionType.APPLICATION_COMMAND) {
        if (data.name === "get_counter") {
            let counterName = data.options[0].value;

            let counterDate = getCounterDate(counterName);
            let responseText = "";
            if (!counterDate) {
                responseText = "Invalid counter name.";
            } else {
                responseText = `Days since "${counterName}" was last set: ${Math.floor(Number((new Date() - counterDate) / (1000 * 3600 * 24)))}`;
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
            let response = "";
            
            let counterName = data.options[0].value;
            let counterDate = data.options[1].value || new Date();

            if (isNaN(Date.parse(counterDate))) {
                response = "Invalid date format. Please use YYYY-MM-DD.";
            }
            else if (counterDate > new Date()){
                response = "Date cannot be in the future.";
            } else {
                let success = addCounter(counterName, new Date(counterDate));
            
                if (!success) {
                    response = "Counter assignment failed.";
                }
                else {
                    response = `Counter "${counterName}" date set to ${counterDate}.`;
                }
            }
            saveCountersToFile();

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
            let response = ""

            let counterVal = getCounterValue(counterName);
            let newCounterValue = setCounterValue(counterName, counterVal + 1);
            
            if (!newCounterValue) {
                response = `Counter with name "${counterName}" does not exist.`;
            } else {
                setCounterDate(counterName, new Date());
                response = `New value for counter ${counterName}: ${newCounterValue}`;
                saveCountersToFile();
            }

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

        if (data.name === "remove_counter") {
            let counterName = data.options[0].value;
            
            let response = ""
            let isRemoved = removeCounter(counterName);
            if (isRemoved) {
                response = `Removed counter with name ${counterName}.`;
                saveCountersToFile();
            }
            else {
                response = `Failed to remove counter with name ${counterName}.`;
            }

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

        console.error(`unknown command: ${data.name}`);
        return res.status(400).json({ error: 'unknown command' });
    }

    console.error('unknown interaction type', type);
    return res.status(400).json({ error: 'unknown interaction type' });

});

app.listen(PORT, () => {
    console.log('Listening on port', PORT);

    loadJSON();
});
