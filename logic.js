/**
 * Structure:
 * {
 *   name: KEY; string for name of counter
 *   date: Date object for when the counter was last set
 *   value: number of times counter has been proced
 * }
 */
activeCounters = {};

function checkCounterExists(counterName) {
    return counterName in activeCounters;
}

function addCounter(counterName, counterDate = new Date()) {
    if (checkCounterExists(counterName)) {
        return false;
    }

    activeCounters[counterName] = {
        date: counterDate,
        value: 0,
    }
    return true;
}

function removeCounter(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    delete activeCounters[counterName];
    return true;
}

function getCounterDate(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }

    return activeCounters[counterName].date;
}

function setCounterDate(counterName, counterDate) {
    if (!checkCounterExists(counterName)) {
        return false;
    }

    activeCounters[counterName].date = counterDate;
    return true;
}

function getCounterValue(counterName) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    return activeCounters[counterName].value;
}

function setCounterValue(counterName, newValue = 1) {
    if (!checkCounterExists(counterName)) {
        return false;
    }
    activeCounters[counterName].value = newValue;
    return activeCounters[counterName].value;
}