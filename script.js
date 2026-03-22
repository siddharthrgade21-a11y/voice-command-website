const startBtn = document.getElementById("start-btn");
const result = document.getElementById("result");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

// Language
recognition.lang = "en-US";

// When button is clicked
startBtn.addEventListener("click", () => {
    recognition.start();
    result.innerText = "Listening...";
});

// When voice is recognized
recognition.onresult = (event) => {

    const command = event.results[0][0].transcript.toLowerCase();
    result.innerText = command;

    if(command.includes("open youtube")){
        window.open("https://www.youtube.com");
    }
    else if(command.includes("open google")){
        window.open("https://www.google.com");
    }
    else if(command.includes("open calculator")){
        window.open("https://www.google.com/search?q=calculator");
    }
    else if(command.includes("search")){
        const searchText = command.replace("search", "");
        window.open(`https://www.google.com/search?q=${searchText}`);
    }
};