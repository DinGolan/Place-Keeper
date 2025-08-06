/****************/
/* Place Keeper */
/****************/

'use strict';

// Constants //
const LENGTH_ID = 5;

// Global Variables //
window.utilService = {
    saveToStorage,
    loadFromStorage,
    generateId
};

// Function Implementations //
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

function generateId(length = LENGTH_ID) {
    let randomTxt = '';
    
    const possibleLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < length; i++) {
        let randIdx = Math.floor(Math.random() * possibleLetters.length);
        randomTxt  += possibleLetters.charAt(randIdx);
    }

    return randomTxt;
}