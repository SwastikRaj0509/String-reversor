function reverseString() {
    let text = document.getElementById("textInput").value;
    let result = document.getElementById("result");

    if (text === "") {
        result.innerText = "⚠️ Please enter text!";
        return;
    }

    // Reverse manually
    let reversed = "";

    for (let i = text.length - 1; i >= 0; i--) {
        reversed += text[i];
    }

    result.innerText = "Reversed: " + reversed;
}