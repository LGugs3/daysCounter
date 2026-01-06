import 'dotenv/config';
import { type } from 'node:os';
import { InstallGlobalCommands } from './utils.js';
import { MessageComponentTypes } from 'discord-interactions';
import { describe } from 'node:test';

const TEST_COMMAND = {
  name: 'test',
  description: 'Basic command',
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 1, 2],
};


const GET_COUNTER = {
  name: 'get_counter',
  description: 'Get the number of days since the counter was last set',
  type: 1,
  options: [
    {
      name: 'name',
      description: 'Name of the counter',
      type: 3,
      required: true,
    }
  ],
}

const SET_COUNTER = {
  name: 'set_counter',
  description: 'Set the counter to specific date',
  type: 1,
  options: [
    {
      name: 'name',
      description: 'Name of the counter',
      type: 3,
      required: true,
    },
    {
      name: 'date',
      description: 'Date to set the counter to, otherwise today',
      type: 3,
      required: false,
    }
  ]
}

const INC_COUNTER = {
  name: 'inc_counter',
  description: 'Increment the counter',
  type: 1,
  options: [
    {
      name: 'name',
      description: 'Name of the counter',
      type: 3,
      required: true,
    },
    {
      name: 'amount',
      description: 'Amount to increment the counter by, default 1',
      type: 4,
    } 
  ]
}

const ALL_COMMANDS = [TEST_COMMAND, GET_COUNTER, SET_COUNTER];

InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);
