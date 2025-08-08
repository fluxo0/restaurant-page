const locationArr = ["Interdimensional Plaza, Suite 42",
                     "123 Quantum Lane",
                     "Cosmic City, Nebula 90210",
                     "United Multiverse"];

export default function contact() {
    const content = document.querySelector("#content");

    const headingContainer = document.createElement("div");
    headingContainer.setAttribute("class", "heading-container");
    headingContainer.textContent = "Contact Us";
    content.appendChild(headingContainer);

    const locationContainer = document.createElement("div");
    locationContainer.setAttribute("class", "content-container");
    locationContainer.textContent = "Burgerverse Headquarters";
    headingContainer.appendChild(locationContainer);

    for (let i = 0; i < locationArr.length; i++) {
        const location = document.createElement("p");
        location.textContent = locationArr[i];
        locationContainer.appendChild(location);
    }
    
    const phone = document.createElement("p");
    phone.setAttribute("class", "phone");
    phone.textContent = "Phone: +1 (555) BURG-777";
    locationContainer.appendChild(phone);
}