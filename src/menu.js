const burgersArr = [["The Quantum Classic", "Our core universe's perfect burger",
                     `Double beef, American cheese, lettuce, tomato, pickles,
                      "timeless" sauce`, "$2"],
                    
                    ["The CyberPunk Deluxe", "Neon-lit, high-tech flavors",
                     `Impossible™ patty, vegan cheese, wasabi mayo, crispy onion strings,
                      served on a black charcoal bun`, "$3"],
                    
                    ["The Wild West Rancher", "Smoky, bold, and untamed",
                     "BBQ bourbon-glazed beef, cheddar, onion rings, bacon, and jalapeños",
                     "$4"]];
                    
const dessertsArr = [["The Infinity Shake", "Ever-changing flavors, cosmic sprinkles"],
                     ["Molten Lava Core", 'Chocolate lava cake with "erupting" caramel']];

export default function menu() {
    const content = document.querySelector("#content");

    const headingContainer = document.createElement("div");
    headingContainer.setAttribute("class", "heading-container");
    content.appendChild(headingContainer);

    const menuTitle = document.createElement("div");
    menuTitle.setAttribute("class", "container-title");
    menuTitle.textContent = "Menu";
    headingContainer.appendChild(menuTitle);
   
    const burgersContainer = document.createElement("div");
    burgersContainer.setAttribute("class", "content-container");
    headingContainer.appendChild(burgersContainer);

    const burgerTitle = document.createElement("div");
    burgerTitle.setAttribute("class", "container-title");
    burgerTitle.textContent = "DIMENSIONAL BURGERS (Choose Your Universe)";
    burgersContainer.appendChild(burgerTitle);

    for (let i = 0; i < burgersArr.length; i++) {
        for (let j = 0; j < burgersArr[i].length; j++) {
            if (j === 0) {
                const div = document.createElement("div");
                div.setAttribute("class", "burger");
                burgersContainer.appendChild(div);
            }
            
            const burger = document.querySelector(".burger:last-child");
            const p = document.createElement("p");
            p.textContent = burgersArr[i][j];
            burger.appendChild(p);                  
        }   
    }

    const dessertsContainer = document.createElement("div");
    dessertsContainer.setAttribute("class", "content-container");
    headingContainer.appendChild(dessertsContainer);

    const dessertTitle = document.createElement("div");
    dessertTitle.setAttribute("class", "container-title");
    dessertTitle.textContent = "DESSERT REALMS";
    dessertsContainer.appendChild(dessertTitle);

    for (let i = 0; i < dessertsArr.length; i++) {
        for (let j = 0; j < dessertsArr[i].length; j++) {
            if (j === 0) {
                const div = document.createElement("div");
                div.setAttribute("class", "dessert");
                dessertsContainer.appendChild(div);
            }

            const dessert = document.querySelector(".dessert:last-child");
            const p = document.createElement("p");
            p.textContent = dessertsArr[i][j];
            dessert.appendChild(p);          
        }   
    }
}