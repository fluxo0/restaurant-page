const locationArr = ["Interdimensional Plaza, Suite 42",
                     "123 Quantum Lane",
                     "Cosmic City, Nebula 90210",
                     "United Multiverse"];

export default function contact() {
    const content = document.querySelector("#content");

    const headingContainer = document.createElement("div");
    headingContainer.setAttribute("class", "heading-container");
    content.appendChild(headingContainer);

    const contactTitle = document.createElement("div");
    contactTitle.setAttribute("class", "container-title");
    contactTitle.textContent = "Contact Us";
    headingContainer.appendChild(contactTitle);

    const locationContainer = document.createElement("div");
    locationContainer.setAttribute("class", "content-container");
    headingContainer.appendChild(locationContainer);

    const locationTitle = document.createElement("div");
    locationTitle.setAttribute("class", "container-title");
    locationTitle.textContent = "Burgerverse Headquarters";
    locationContainer.appendChild(locationTitle);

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