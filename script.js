const result = document.getElementById("result");
const lengthEl = document.getElementById("length");
const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");

const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerSet = "abcdefghijklmnopqrstuvwxyz";
const numberSet = "0123456789";
const symbolSet = "!@#$%^&*()_+";

function generate() {
    let allChars = "";
    let password = "";

    if (upper.checked) allChars += upperSet;
    if (lower.checked) allChars += lowerSet;
    if (number.checked) allChars += numberSet;
    if (symbol.checked) allChars += symbolSet;

    if (allChars === "") {
        alert("Kamida bitta tanlang!");
        return;
    }

    for (let i = 0; i < lengthEl.value; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    result.value = password;
}

function copy() {
    if (result.value === "") return;
    navigator.clipboard.writeText(result.value);
    alert("Parol nusxalandi ✅");
}
