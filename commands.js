import 'dotenv/config';
import { InstallGlobalCommands } from './utils.js';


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
      name: 'days',
      description: 'Number of days to increment by (default 1)',
      type: 4,
    }
  ]
}

const REMOVE_COUNTER = {
  name: 'remove_counter',
  description: 'Remove a counter',
  type: 1,
  options: [
    {
      name: 'name',
      description: 'Name of the counter',
      type: 3,
      required: true,
    }
  ]
}

const ALL_COMMANDS = [
  GET_COUNTER,
  SET_COUNTER,
  INC_COUNTER,
  REMOVE_COUNTER];

InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);
