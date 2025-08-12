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
    btnEvent(pageState, this.textContent, this);
});

menuBtn.addEventListener("click", function () {
    btnEvent(pageState, this.textContent, this);
});

contactBtn.addEventListener("click", function () {
    btnEvent(pageState, this.textContent, this);
});

function btnEvent(x, y, z) {
    if (x === y) return;
    pageState = y;

    homeBtn.setAttribute("class", "");
    menuBtn.setAttribute("class", "");
    contactBtn.setAttribute("class", "");

    z.setAttribute("class", "on");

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

