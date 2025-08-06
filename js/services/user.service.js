/****************/
/* Place Keeper */
/****************/

'use strict';

// Constants //
const USER_STORAGE_KEY = 'userData';

const defaultUser = {
    email:    '',
    age:      18,
    bgColor:  '#ffffff',
    txtColor: '#000000',
    birthDate: '',
    birthTime: ''
};

// Global Variables //
window.userService = {
    getUser,
    saveUser,
    getDefaultUser
};

// Function Implementations //
function getUser() {
    return utilService.loadFromStorage(USER_STORAGE_KEY) || getDefaultUser();
}

function saveUser(user) {
    utilService.saveToStorage(USER_STORAGE_KEY, user);
}

function getDefaultUser() {
    return { ...defaultUser }
}