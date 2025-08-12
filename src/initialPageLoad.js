export default function initialPageLoad() {
    const content = document.querySelector("#content");

    const headingContainer = document.createElement("div");
    headingContainer.setAttribute("class", "heading-container");
    headingContainer.textContent = "Burgerverse";
    content.appendChild(headingContainer);

    const aboutContainer = document.createElement("p");
    aboutContainer.setAttribute("class", "about-container");
    aboutContainer.textContent = `Founded in 2025 by intergalactic food scientist
        Dr. Patty McFlux, Burgerverse began as a wild experiment in flavor dimensions. 
        After discovering a rare cosmic spice on an asteroid (dubbed "Umami-42"),
        Dr. McFlux vowed to bring the most out-of-this-world burgers to Earth.`;
    content.appendChild(aboutContainer);

    const hoursContainer = document.createElement("div");
    hoursContainer.setAttribute("class", "content-container");
    content.appendChild(hoursContainer);

    const hoursTitle = document.createElement("div");
    hoursTitle.setAttribute("class", "container-title");
    hoursTitle.textContent = "Hours";
    hoursContainer.appendChild(hoursTitle);

    const hoursMT = document.createElement("p");
    hoursMT.textContent = "Monday - Thursday: 11:00 AM - 10:00 PM";
    hoursContainer.appendChild(hoursMT);

    const hoursFS = document.createElement("p");
    hoursFS.textContent = "Friday - Saturday: 11:00 AM - MIDNIGHT";
    hoursContainer.appendChild(hoursFS);

    const hoursS = document.createElement("p");
    hoursS.textContent = "Sunday: 12:00 AM - 9:00 PM";
    hoursContainer.appendChild(hoursS);
    
    const locationContainer = document.createElement("div");
    locationContainer.setAttribute("class", "content-container");
    content.appendChild(locationContainer);

    const locationTitle = document.createElement("div");
    locationTitle.setAttribute("class", "container-title");
    locationTitle.textContent = "Location";
    locationContainer.appendChild(locationTitle);

    const locationPar = document.createElement("p");
    locationPar.textContent = `123 Nebula Boulevard, Andromeda District,
                               New New York`;
    locationContainer.appendChild(locationPar);
}