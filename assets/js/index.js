
// Ejercicio 1

function toggleBorder(img)
{
    if (img.style.border) {
        img.style.border = '';
    } else {
        img.style.border = '2px solid red';
    }
}

// Ejercicio 2

const maxStickers = 10;

function verifyStickers() {
    const stickers = document.querySelectorAll(".sticker-item");
    const result = document.querySelector(".text-result");

    let amountChecked = 0;
    for (let i = 0; i < stickers.length; i++) {
        amountChecked += Number(stickers[i].querySelector("input").value);
    }

    if (amountChecked > maxStickers) {
        result.textContent = "Llevas demasiados stickers";
        result.style.color = "red";
    } else {
        result.textContent = "Llevas " + amountChecked + " stickers";
        result.style.color = "green";
    }
}

// Ejercicio 3

const firstPassword = "911";
const secondPassword = "714";

function verifyPassword() {
    const value1 = document.querySelector("#password1").value;
    const value2 = document.querySelector("#password2").value;
    const value3 = document.querySelector("#password3").value;
    const result = document.querySelector(".text-result");

    if (value1 + value2 + value3 === firstPassword) 
    {
        result.textContent = "Password 1 correcto";
        result.style.color = "green";
    }
    else if (value1 + value2 + value3 === secondPassword) 
    {
        result.textContent = "Password 2 correcto";
        result.style.color = "green";
    }
    else 
    {
        result.textContent = "Password incorrecto";
        result.style.color = "red";
    }
}