/**
 * Structure:
 * {
 *   [name] KEY; string for name of counter
 *   date: Date object for when the counter was last set
 *   value: number of times counter has been proced
 * }
 */
var activeCounters = {};

function checkCounterExists(counterName) {
    return counterName in activeCounters;
}

function parseCounterName(counterName) {
    return counterName.trim().toLowerCase();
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

    console.log(`Added counter ${counterName}:`, activeCounters[counterName]);
    console.log("All counters:", activeCounters);

    return checkCounterExists(counterName);
}

function removeCounter(counterName) {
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

function setCounterDate(counterName, counterDate) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);

    activeCounters[counterName].date = counterDate;
    return true;
}

function getCounterValue(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    counterName = parseCounterName(counterName);
    
    return activeCounters[counterName].value;
}

export function setCounterValue(counterName, newValue = 1) {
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