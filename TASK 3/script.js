const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let value = "";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let text = btn.innerText;

        if (text === "C") {
            value = "";
            display.value = "";
        }
        else if (text === "=") {
            try {
                value = value.replace("×", "*").replace("÷", "/");
                value = eval(value);
                display.value = value;
            } catch {
                display.value = "Error";
                value = "";
            }
        }
        else {
            value += text;
            display.value = value;
        }
    });
});