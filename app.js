const inputSlider = document.querySelector("[data-lengthslider]");
const lengthDisplay = document.querySelector("[data-lengthnumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copybtn = document.querySelector("[data-copy]");
const copymsg = document.querySelector("[data-copymsg]");
const uppercase = document.querySelector("#uppercase");
const lowercase = document.querySelector("#lowercase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generatebtn = document.querySelector(".generatebutton");
const allcheckbox = document.querySelectorAll("input[type=checkbox]");
const symbolChars = ".-*/+`~!@#$%^&*()-=_+\\][{}|;:',./<>?";

let password = "";
let passwordlength = 10;
let checkcount = 0;

// HANDLE SLIDER
function handleslider() {
    inputSlider.value = passwordlength;
    lengthDisplay.innerText = passwordlength;

    const min=inputSlider.min;
    const max=inputSlider.max;
    inputSlider.style.backgroundSize=((passwordlength-min)*100/(max-min))
}

function setindicator(color) {
    indicator.style.backgroundColor = color;
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min)) + min; 
}

function generateNumber() {
    return random(0, 10);
}

function generateLowercase() {
    return String.fromCharCode(random(97, 123));
}

function generateUppercase() {
    return String.fromCharCode(random(65, 91));
}

function generateSymbol() {
    const randomnum = random(0, symbolChars.length);
    return symbolChars.charAt(randomnum);
}

function calculateStrength() {
    let up = uppercase.checked;
    let low = lowercase.checked;
    let sym = symbols.checked;
    let num = numbers.checked;

    if (up && low && (sym || num) && passwordlength >= 12) {
        setindicator("#0f0");  // Green - Strong
    } else if ((up || low) && (sym || num) && passwordlength >= 8) {
        setindicator("#ff0");  // Yellow - Medium
    } else if ((up || low) && (sym || num) && passwordlength >= 6) {
        setindicator("#ff9");  // Light Yellow - Weak
    } else {
        setindicator("#f00");  // Red - Very Weak
    }
}

function copycontent() {
    try {
        navigator.clipboard.writeText(passwordDisplay.value);
        copymsg.innerText = "Copied";
    } catch (e) {
        copymsg.innerText = "ERROR";
    }
    copymsg.classList.add("active");
    setTimeout(() => {
        copymsg.classList.remove("active");
    }, 2000);
}

inputSlider.addEventListener("input", (e) => {
    passwordlength = Number(e.target.value);
    handleslider();
});

copybtn.addEventListener('click', () => {
    if (passwordDisplay.value) {
        copycontent();
    }
});

function handlecheckboxchange() {
    checkcount = 0;
    allcheckbox.forEach((checkbox) => {
        if (checkbox.checked) checkcount++;
    });

    // Adjust password length if necessary
    if (checkcount > passwordlength) {
        passwordlength = checkcount;
        handleslider();
    }
}

function shufflepassword(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join("");
}

allcheckbox.forEach((checkbox) => {
    checkbox.addEventListener('change', handlecheckboxchange);
});

generatebtn.addEventListener('click', () => {
    if (checkcount === 0) return;

    if (checkcount > passwordlength) {
        passwordlength = checkcount;
        handleslider();
    }

    let functionarray = [];
    password = "";

    if (uppercase.checked) functionarray.push(generateUppercase);
    if (lowercase.checked) functionarray.push(generateLowercase);
    if (symbols.checked) functionarray.push(generateSymbol);
    if (numbers.checked) functionarray.push(generateNumber);

    // Ensure required characters are included
    for (let i = 0; i < functionarray.length; i++) {
        password += functionarray[i]();
    }

    // Generate remaining characters
    for (let i = 0; i < passwordlength - functionarray.length; i++) {
        let randomIndex = random(0, functionarray.length);
        password += functionarray[randomIndex]();
    }

    // Shuffle password
    password = shufflepassword(Array.from(password));

    // Display password
    passwordDisplay.value = password;

    // Now call calculateStrength to set the indicator color after the password is generated
    calculateStrength();
});
