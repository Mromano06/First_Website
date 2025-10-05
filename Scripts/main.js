
const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/Umbrella.png")
        myImage.setAttribute("src", "images/Attention.png");
    else
        myImage.setAttribute("src", "images/Umbrella.png")
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
        setUserName(); // This added else if loops the setUserName funtion for null values
    }
    else {
        localStorage.setItem("name", myName);
        myHeading.textContent = `Welcome, ${myName}`;
    }
}

if (!localStorage.getItem("name")) {
    setUserName();
}
else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `Welcome, ${storedName}`; // fn + esc to get ` symbol
}

myButton.addEventListener("click", () => {
    setUserName();
});