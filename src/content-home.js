import restaurantImage from "./img/aurela-redenica-EH4Vn4QgZFg-unsplash.jpg";

const createContentHome = () => {
    const content = document.querySelector("#content");

    const headline = document.createElement("h2");
    headline.textContent = "Welcome to our restaurant's page!";

    const image = document.createElement("img");
    image.src = restaurantImage;

    const descriptionHistory = document.createElement("p");
    descriptionHistory.textContent = " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras porttitor non nibh a fermentum. Duis tincidunt, justo eget convallis ultricies, ipsum arcu vestibulum odio, eget convallis lorem purus in velit. Morbi viverra ante dui, quis tincidunt ligula dignissim eu. In sagittis, dolor vitae ornare sodales, velit libero malesuada elit, vel aliquam ex urna sed mauris. Sed vitae elementum lectus. Fusce et sagittis magna. Donec porta ut nisl sit amet porta. Proin at risus maximus, viverra turpis eget, varius quam. Nam in neque eu ipsum maximus placerat sed quis felis. Vestibulum nec urna ullamcorper, commodo leo id, pretium magna. Donec at gravida justo. Praesent suscipit elementum maximus. ";

    const descriptionCuisine = document.createElement("p");
    descriptionCuisine.textContent = "Donec velit massa, pretium sed fringilla ac, molestie at elit. Phasellus vitae consequat sem. Integer imperdiet feugiat lorem rutrum mollis. Nulla vel viverra odio. Sed ut purus neque. Aliquam ornare, augue sed ornare suscipit, leo metus luctus odio, ac molestie arcu est quis libero. Mauris ut lacinia dui. Praesent felis quam, porta ut pretium a, viverra id neque. Proin rutrum vitae libero in placerat. Phasellus sapien erat, rhoncus sed venenatis sed, suscipit sit amet augue.";

    content.appendChild(headline);
    content.appendChild(image);
    content.appendChild(descriptionHistory);
    content.appendChild(descriptionCuisine);
};

export { createContentHome };
