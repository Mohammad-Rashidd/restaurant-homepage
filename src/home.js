export default function loadHome() {
  const content = document.getElementById("content");
  content.innerHTML = ""; // clear old content

  const homeDiv = document.createElement("div");

  const headline = document.createElement("h1");
  headline.textContent = "Welcome to Our Restaurant 🍴";

  const image = document.createElement("img");
  image.src = "https://img.freepik.com/free-photo/top-view-table-full-delicious-food-composition_23-2149141352.jpg";
  image.alt = "Delicious food";

  const description = document.createElement("p");
  description.textContent =
    "We serve the most delicious dishes with fresh ingredients and love. Come and taste the magic!";

  homeDiv.appendChild(headline);
  homeDiv.appendChild(image);
  homeDiv.appendChild(description);

  content.appendChild(homeDiv);
}

;
