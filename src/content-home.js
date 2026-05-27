const createContentHome = () => {
    const content = document.querySelector("#content");

    const headline = document.createElement("h1");
    headline.textContent = "Welcome to our restaurant page!";

    const image = document.createElement("div");
    image.textContent = "Some image";

    const pHistory = document.createElement("p");
    pHistory.textContent = "Here paragraph about our history";

    const pCuisine = document.createElement("p");
    pCuisine.textContent = "Here paragraph about our cuisine";

    content.appendChild(headline);
    content.appendChild(image);
    content.appendChild(pHistory);
    content.appendChild(pCuisine);

    console.log('HTML (content) generated!');
};

export { createContentHome };
