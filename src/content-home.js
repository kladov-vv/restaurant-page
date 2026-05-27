const createContentHome = () => {
    const content = document.querySelector("#content");

    const headline = document.createElement("h2");
    headline.textContent = "Welcome to our restaurant page!";

    const image = document.createElement("img");
    image.textContent = "Some image";

    const pHistory = document.createElement("p");
    pHistory.textContent = "Here paragraph about our history";

    const pCuisine = document.createElement("p");
    pCuisine.textContent = "Here paragraph about our cuisine";

    content.appendChild(headline);
    content.appendChild(image);
    content.appendChild(pHistory);
    content.appendChild(pCuisine);
};

export { createContentHome };
