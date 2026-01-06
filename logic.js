/**
 * Structure:
 * {
 *   [name] KEY; string for name of counter
 *   date: Date object for when the counter was last set
 *   value: number of times counter has been proced
 * }
 */
var activeCounters = {};

export function stringifyCounters() {
    return JSON.stringify(activeCounters);
}

export function loadCountersFromJSON(jsonString) {
    if (!jsonString) return;
    activeCounters = JSON.parse(jsonString);
}

function parseCounterName(counterName) {
    return counterName.trim().toLowerCase();
}

function checkCounterExists(counterName) {
    counterName = parseCounterName(counterName);
    return counterName in activeCounters;
}

export function addCounter(counterName, counterDate = new Date()) {
    if (checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);

    activeCounters[counterName] = {
        date: counterDate,
        value: 0,
    }

    return checkCounterExists(counterName);
}

export function removeCounter(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);

    delete activeCounters[counterName];
    return true;
}

export function getCounterDate(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);

    return activeCounters[counterName].date;
}

export function setCounterDate(counterName, counterDate = new Date()) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);

    activeCounters[counterName].date = counterDate;
    return true;
}

export function getCounterValue(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);
    
    return activeCounters[counterName].value;
}

export function setCounterValue(counterName, newValue) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);
    
    activeCounters[counterName].value = newValue;
    return activeCounters[counterName].value;
}

export function listCounters() {
    return Object.keys(activeCounters);
}
