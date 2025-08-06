/****************/
/* Place Keeper */
/****************/

// Function Implementations //
function onInit() {
    const user = userService.getUser();
    if (user) {
        populateForm(user);

        document.documentElement.style.setProperty('--color-bg'  , user.bgColor  || '#ffffff');
        document.documentElement.style.setProperty('--color-text', user.txtColor || '#000000');
    }

    // [Email] Clean & Focus //
    const formElements = getFormElements();
    formElements.elInputEmail.focus();
    formElements.elInputEmail.value = '';
}

function populateForm(user) {
    const formElements = getFormElements();

    formElements.elInputEmail.value         = user.email     || '';
    formElements.elInputAge.value           = user.age       || 18;
    formElements.elSpanAgeValue.textContent = user.age       || 18;
    formElements.elInputGender.value        = user.gender    || '';
    formElements.elInputBgColor.value       = user.bgColor   || '#ffffff';
    formElements.elInputTxtColor.value      = user.txtColor  || '#000000';
    formElements.elInputBirthDate.value     = user.birthDate || '';
    formElements.elInputBirthTime.value     = user.birthTime || '';
}

function onAgeInput(value) {
    const elSpanAgeValue       = document.querySelector('.span-age-value');
    elSpanAgeValue.textContent = value;
}

function onSaveUserSettings(event) {
    event.preventDefault();
    
    const formElements = getFormElements();

    const isValidUserSettings = validateUserSettings(formElements);
    if (!isValidUserSettings) return;

    const userData = {
        email:     formElements.elInputEmail.value,
        age:       formElements.elInputAge.value,
        gender:    formElements.elInputGender.value,
        bgColor:   formElements.elInputBgColor.value,
        txtColor:  formElements.elInputTxtColor.value,
        birthDate: formElements.elInputBirthDate.value,
        birthTime: formElements.elInputBirthTime.value
    };

    userService.saveUser(userData);

    document.documentElement.style.setProperty('--color-bg'  , userData.bgColor);
    document.documentElement.style.setProperty('--color-text', userData.txtColor);

    showSaveMessage();
}

function getFormElements() {
    const elInputEmail     = document.querySelector('.input-email');
    const elInputAge       = document.querySelector('.input-age');
    const elInputGender    = document.querySelector('.input-gender');
    const elSpanAgeValue   = document.querySelector('.span-age-value');
    const elInputBgColor   = document.querySelector('.input-bg-color');
    const elInputTxtColor  = document.querySelector('.input-txt-color');
    const elInputBirthDate = document.querySelector('.input-birth-date');
    const elInputBirthTime = document.querySelector('.input-birth-time');
    
    return {
        elInputEmail,
        elInputAge,
        elInputGender,
        elSpanAgeValue,
        elInputBgColor,
        elInputTxtColor,
        elInputBirthDate,
        elInputBirthTime
    };
}

function validateUserSettings(formElements) {
    const emailValue     = formElements.elInputEmail.value.trim();
    const ageValue       = formElements.elInputAge.value;
    const genderValue    = formElements.elInputGender.value.trim();
    const birthDateValue = formElements.elInputBirthDate.value; 
    const birthTimeValue = formElements.elInputBirthTime.value.trim();

    // [1][Validation] Email //
    if (!emailValue) {
        alert('[Error] Email Address is Required ...');
        formElements.elInputEmail.focus();
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        alert('[Error] Please Enter a Valid Email Address ...');
        formElements.elInputEmail.focus();
        return false;
    }

    // [2][Validation] Age //
    const ageNum = parseInt(ageValue, 10);
    if (!ageValue || isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
        alert('[Error] Please Select a Valid Age Between [18 - 120] ...');
        return false;
    }

    // [3][Validation] Gender //
    const allowedGenders = ['Male', 'Female', 'Other'];
    if (!genderValue || !allowedGenders.includes(genderValue)) {
        alert('[Error] Please Select a Valid Gender ...');
        return false;
    }

    // [4][Validation] Birth Date //
    if (birthDateValue && isNaN(new Date(birthDateValue).getTime())) {
        alert('[Error] Invalid Birth Date Format ...');
        return false;
    }

    // [5][Validation] Birth Date vs. Age //
    const isValidBirthDate = validateAgeWithBirthYear(ageValue, birthDateValue);
    if (!isValidBirthDate) {
        alert('[Error] Age Doesn\'t Match Birth Year ...');
        return false;
    }

    // [6][Validation] Birth Time //
    const birthTimeRegex = /^\d{2}:\d{2}$/;
    if (birthTimeValue && !birthTimeRegex.test(birthTimeValue)) {
        alert('[Error] Invalid Birth Time Format ...');
        return false;
    }

    return true;
}

function validateAgeWithBirthYear(age, birthDate) {
    if (!birthDate) return true;

    const birthYear   = new Date(birthDate).getFullYear();
    const currentYear = new Date().getFullYear();
    const calcAge     = currentYear - birthYear;
    const ageNum      = parseInt(age, 10);

    return ageNum === calcAge;
}

function onResetBgColor() {
    const bgColorInput = document.querySelector('.input-bg-color');
    bgColorInput.value = '#ffffff';
}

function onResetTxtColor() {
    const txtColorInput = document.querySelector('.input-txt-color');
    txtColorInput.value = '#000000';
}

function showSaveMessage() {
    const elMessage = document.querySelector('.save-message');
    elMessage.classList.remove('hidden');

    // Hide After 3 (Sec) //
    const delayMs = 3000;
    setTimeout(() => {
        elMessage.classList.add('hidden');
    }, delayMs);
}