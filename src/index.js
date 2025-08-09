import "./styles.css";
import initialPageLoad from "./initialPageLoad.js";
import menu from "./menu.js";
import contact from "./contact.js";

const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const contactBtn = document.querySelector("#contact");

let pageState = "Home";

initialPageLoad();

homeBtn.addEventListener("click", function () {
    btnEvent(pageState, this.textContent);
});

menuBtn.addEventListener("click", function () {
    btnEvent(pageState, this.textContent);
});

contactBtn.addEventListener("click", function () {
    btnEvent(pageState, this.textContent);
});

function btnEvent(x, y) {
    if (x === y) return;
    pageState = y;
    const contentNodes = document.querySelectorAll("#content > *");

    contentNodes.forEach(e => {
        e.remove();
    });

    switch (pageState) {
        case homeBtn.textContent:
            initialPageLoad()
            break;
        case menuBtn.textContent:
            menu();
            break;
        case contactBtn.textContent:
            contact();
            break;
    }
}

