let textInput = document.getElementById("textInput");
let wordCount = document.getElementById("wordCount");
let charCount = document.getElementById("charCount");
let clearBtn = document.getElementById("clearBtn");

textInput.addEventListener("input", function () {
    let text = textInput.value;
    charCount.innerText = text.length;

    let trimmed = text.trim();
    if (trimmed === "") {
        wordCount.innerText = 0;
    } else {
        let words = trimmed.split(/\s+/);
        wordCount.innerText = words.length;
    }
});

clearBtn.addEventListener("click", function () {
    textInput.value = "";
    wordCount.innerText = 0;
    charCount.innerText = 0;
});
