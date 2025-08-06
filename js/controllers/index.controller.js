/****************/
/* Place Keeper */
/****************/

'use strict';

// Function Implementations //
function onInit() {
    const user = userService.getUser();
    if (user) {        
        document.documentElement.style.setProperty('--color-bg'  , user.bgColor  || '#ffffff');
        document.documentElement.style.setProperty('--color-text', user.txtColor || '#000000');
    }
}