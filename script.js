const jsonInput = document.getElementById("jsonInput");
const message = document.getElementById("message");

const formatBtn = document.getElementById("formatBtn");
const validateBtn = document.getElementById("validateBtn");
const minifyBtn = document.getElementById("minifyBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

const uploadBtn = document.getElementById("uploadBtn");
const downloadBtn = document.getElementById("downloadBtn");
const fileInput = document.getElementById("fileInput");

const charCount = document.getElementById("charCount");
const lineCount = document.getElementById("lineCount");

const themeToggle = document.getElementById("themeToggle");

function showMessage(text, type = "success") {

    message.textContent = text;

    if(type === "success"){
        message.style.color = "#22c55e";
    }
    else{
        message.style.color = "#ef4444";
    }
}

function updateStats() {

    const text = jsonInput.value;

    charCount.textContent =
        `Characters: ${text.length}`;

    const lines =
        text.length === 0
            ? 0
            : text.split("\n").length;

    lineCount.textContent =
        `Lines: ${lines}`;
}

jsonInput.addEventListener(
    "input",
    updateStats
);

formatBtn.addEventListener("click", () => {

    try{

        const parsed =
            JSON.parse(jsonInput.value);

        jsonInput.value =
            JSON.stringify(
                parsed,
                null,
                4
            );

        updateStats();

        showMessage(
            "JSON formatted successfully."
        );

    }
    catch(error){

        showMessage(
            "Invalid JSON: " + error.message,
            "error"
        );

    }

});

validateBtn.addEventListener("click", () => {

    try{

        JSON.parse(
            jsonInput.value
        );

        showMessage(
            "Valid JSON."
        );

    }
    catch(error){

        showMessage(
            "Invalid JSON: " + error.message,
            "error"
        );

    }

});

minifyBtn.addEventListener("click", () => {

    try{

        const parsed =
            JSON.parse(
                jsonInput.value
            );

        jsonInput.value =
            JSON.stringify(parsed);

        updateStats();

        showMessage(
            "JSON minified successfully."
        );

    }
    catch(error){

        showMessage(
            "Invalid JSON: " + error.message,
            "error"
        );

    }

});

copyBtn.addEventListener("click", async () => {

    try{

        await navigator.clipboard.writeText(
            jsonInput.value
        );

        showMessage(
            "Copied to clipboard."
        );

    }
    catch(error){

        showMessage(
            "Clipboard access failed.",
            "error"
        );

    }

});

clearBtn.addEventListener("click", () => {

    jsonInput.value = "";

    updateStats();

    showMessage(
        "Editor cleared."
    );

});

uploadBtn.addEventListener("click", () => {

    fileInput.click();

});

fileInput.addEventListener(
    "change",
    (event) => {

        const file =
            event.target.files[0];

        if(!file){
            return;
        }

        const reader =
            new FileReader();

        reader.onload = (e) => {

            jsonInput.value =
                e.target.result;

            updateStats();

            showMessage(
                "JSON file loaded."
            );

        };

        reader.readAsText(file);

    }
);

downloadBtn.addEventListener("click", () => {

    const content =
        jsonInput.value;

    if(content.trim() === ""){

        showMessage(
            "Nothing to download.",
            "error"
        );

        return;
    }

    const blob =
        new Blob(
            [content],
            {
                type:
                "application/json"
            }
        );

    const url =
        URL.createObjectURL(blob);

    const a =
        document.createElement("a");

    a.href = url;

    a.download =
        "formatted-json.json";

    document.body.appendChild(a);

    a.click();

    a.remove();

    URL.revokeObjectURL(url);

    showMessage(
        "JSON downloaded."
    );

});

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light"
        );

        const icon =
            themeToggle.querySelector("i");

        if(
            document.body.classList.contains(
                "light"
            )
        ){

            icon.className =
                "fa-solid fa-sun";

            localStorage.setItem(
                "theme",
                "light"
            );

        }
        else{

            icon.className =
                "fa-solid fa-moon";

            localStorage.setItem(
                "theme",
                "dark"
            );

        }

    }
);

window.addEventListener(
    "load",
    () => {

        const savedTheme =
            localStorage.getItem(
                "theme"
            );

        if(
            savedTheme === "light"
        ){

            document.body.classList.add(
                "light"
            );

            themeToggle.querySelector(
                "i"
            ).className =
                "fa-solid fa-sun";

        }

        updateStats();

    }
);
