export default function loadMenu() {
  const content = document.getElementById("content");

  const categories = [
    {
      name: "Starters",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
      products: [
        {
          name: "Spring Rolls",
          desc: "Crispy veggie rolls",
          price: "&#8377 80",
          img: "https://t4.ftcdn.net/jpg/06/01/67/55/360_F_601675527_qWSgGaZA7MBi6btavu3pHWk9imkClRop.jpg",
        },
        {
          name: "Garlic Bread",
          desc: "Toasted with garlic & butter",
          price: "&#8377 60",
          img: "https://media.istockphoto.com/id/1441714834/photo/fresh-garlic-bread-with-cheese-and-spices-on-the-wooden-table.jpg?s=612x612&w=0&k=20&c=5hWb8Az0zutl1UDoiqm6MIFSa1fHJLje1pw7eQagAcI=",
        },
        {
          name: "Soup",
          desc: "Hot & sour soup",
          price: "&#8377 100",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDpJ-OWJ5TNd8tshljNa0FEbiCqLFbgbvijQ&s",
        },
        {
          name: "Bruschetta",
          desc: "Tomato & basil on bread",
          price: "&#8377 90",
          img: "https://www.shutterstock.com/shutterstock/videos/3527975805/thumb/1.jpg?ip=x480",
        },
        {
          name: "Chicken Wings",
          desc: "Spicy glazed wings",
          price: "&#8377 180",
          img: "https://images7.alphacoders.com/132/thumb-350-1324477.webp",
        },
      ],
    },
    {
      name: "Main Course",
      image:
        "https://media.istockphoto.com/id/1367552480/photo/vegan-mediterranean-diet-food-arrangement-plant-based-recipes-m.jpg?s=2048x2048&w=is&k=20&c=RdZ4fOYlUyHBT4xvJQUkh-qa84OnRgEmrHQgofLprgo=",
      products: [
        {
          name: "Grilled Chicken",
          desc: "Served with veggies",
          price: "&#8377 160",
          img: "https://png.pngtree.com/thumb_back/fh260/background/20240913/pngtree-highly-hyper-realistic-crispy-fried-and-grilled-chicken-4k-image_16193287.jpg",
        },
        {
          name: "Steak",
          desc: "Juicy tender beef steak",
          price: "&#8377 250",
          img: "https://img.freepik.com/premium-photo/meat-steak_131550-9.jpg",
        },
        {
          name: "Pasta",
          desc: "Creamy Alfredo pasta",
          price: "&#8377 150",
          img: "https://img.freepik.com/free-photo/penne-pasta-tomato-sauce-with-chicken-tomatoes-wooden-table_2829-19744.jpg",
        },
        {
          name: "Burger",
          desc: "Cheese beef burger",
          price: "&#8377 200",
          img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnVyZ2VyfGVufDB8fDB8fHww",
        },
        {
          name: "Fish Curry",
          desc: "Spicy Indian style fish curry",
          price: "&#8377 140",
          img: "https://thumbs.dreamstime.com/b/top-view-spicy-hot-bengali-fish-curry-indian-food-fish-curry-red-chili-curry-leaf-coconut-milk-asian-cuisine-top-view-133000880.jpg",
        },
      ],
    },
    {
      name: "Juices",
      image:
        "https://media.istockphoto.com/id/1414019075/photo/close-up-image-of-row-of-five-glass-screw-cap-bottles-of-green-purple-yellow-orange-and-red.jpg?s=612x612&w=0&k=20&c=IGPjq79Db_kzannTYyWKnZMl8L-0QHZN9OO_2j4irpI=",
      products: [
        {
          name: "Orange Juice",
          desc: "Fresh squeezed oranges",
          price: "&#8377 80",
          img: "https://w0.peakpx.com/wallpaper/820/601/HD-wallpaper-fresh-orange-juice-delicious-food-orange-fruits-drinks-healthy.jpg",
        },
        {
          name: "Mango Shake",
          desc: "Sweet ripe mangoes",
          price: "&#8377 90",
          img: "https://media.istockphoto.com/id/904617420/photo/fresh-mango-smoothie-in-the-glass.jpg?s=612x612&w=0&k=20&c=ogIRn5AfahJNU4W8UmQIZ-mJqL9tgOm9yH_-5WJmkSQ=",
        },
        {
          name: "Lemonade",
          desc: "Refreshing lemon drink",
          price: "&#8377 40",
          img: "https://media.istockphoto.com/id/537228258/photo/mason-jar-glasses-of-homemade-lemonade-on-rustic-wood.jpg?s=612x612&w=0&k=20&c=Cb8WMSL5djmvT1Ob3ROTC43BBKWDZ_wlWuaSYvbVw3Q=",
        },
        {
          name: "Pineapple Juice",
          desc: "Tropical flavor",
          price: "&#8377 70",
          img: "https://t3.ftcdn.net/jpg/15/40/19/16/360_F_1540191658_h7Us7aSAyBoIWaRLOXcfn1B0THHwZaYV.jpg",
        },
        {
          name: "Apple Juice",
          desc: "Made from red apples",
          price: "&#8377 90",
          img: "https://t3.ftcdn.net/jpg/01/00/06/84/360_F_100068472_qlRoE3fuzbJzJiranFLHqlq62z1czngf.jpg",
        },
      ],
    },
    {
      name: "Desserts",
      image:
        "https://media.gettyimages.com/id/1336647078/photo/selection-of-homemade-rustic-baked-goods-such-as-sweet-pies-and-cupcakes.jpg?s=612x612&w=gi&k=20&c=x4xYzlIjpbZ9sT_rtjHXwGux52gg1f_0tXoBGmgvOzQ=",
      products: [
        {
          name: "Ice Cream",
          desc: "Vanilla scoop",
          price: "&#8377 70",
          img: "https://t4.ftcdn.net/jpg/07/10/22/23/360_F_710222325_nW5TLBK4JjUVdP4kB9oZAJihEGoOVue7.jpg",
        },
        {
          name: "Brownie",
          desc: "Chocolate fudge brownie",
          price: "&#8377 100",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST2iMttUdOaQikOPGc7YuvTb9sV6CDkskVcw&s",
        },
        {
          name: "Cheesecake",
          desc: "Classic New York style",
          price: "&#8377 90",
          img: "https://media.istockphoto.com/id/1225491381/photo/cheesecake-with-caramel-sauce.jpg?s=612x612&w=0&k=20&c=RhQ8vfvs_W2jJw7EBahIF-UImeBABrVNflM3whnUm_M=",
        },
        {
          name: "Fruit Salad",
          desc: "Fresh seasonal fruits",
          price: "&#8377 120",
          img: "https://t4.ftcdn.net/jpg/01/12/64/23/360_F_112642319_NNbS2tRvZPJxnV62YtUSCAb3G2hjEOlR.jpg",
        },
        {
          name: "Gulab Jamun",
          desc: "Indian sweet balls",
          price: "&#8377 50",
          img: "https://media.istockphoto.com/id/2202928068/photo/indian-cuisine.jpg?s=612x612&w=0&k=20&c=TkRxbeTfLVDvAL9X3UMK0OffniO3stiyBPW1xE0YJ4g=",
        },
      ],
    },
    {
      name: "Specials",
      image: "https://cdn.bhdw.net/im/restaurant-food-wallpaper-2874_w635.webp",
      products: [
        {
          name: "Chef’s Platter",
          desc: "Mix of chef’s favorites",
          price: "&#8377 230",
          img: "https://media.istockphoto.com/id/1332612615/photo/shot-of-an-unrecognisable-man-preparing-a-delicious-meal-at-home.jpg?s=612x612&w=0&k=20&c=49uEPK1bRElKNER1LsMScrWWrL0-iAt42rlqnWFO3v0=",
        },
        {
          name: "Tandoori Mix",
          desc: "Spicy grilled platter",
          price: "&#8377 250",
          img: "https://spicytime.ca/cdn/shop/files/Untitleddesign_39.png?v=1726719812",
        },
        {
          name: "BBQ Ribs",
          desc: "Slow-cooked ribs",
          price: "&#8377 330",
          img: "https://t3.ftcdn.net/jpg/12/88/39/36/360_F_1288393668_xTM8r04bZWjoRntVLud9tIvGIgTbZSZn.jpg",
        },
        {
          name: "Seafood Special",
          desc: "Fresh catch of the day",
          price: "&#8377 400",
          img: "https://wallpapercat.com/w/full/2/7/2/591016-3840x2160-desktop-4k-seafood-wallpaper-image.jpg",
        },
        {
          name: "Veg Feast",
          desc: "Indian style thali",
          price: "&#8377 210",
          img: "https://thumbs.dreamstime.com/b/indian-vegetarian-food-flat-lay-white-rice-matar-paneer-naan-roti-aloo-gobi-delicious-bowls-plates-fresh-meal-rustic-387029432.jpg",
        },
      ],
    },
  ];

  // Render Categories
  function renderCategories() {
    content.innerHTML = "<h2>Menu Categories</h2>";

    const grid = document.createElement("div");
    grid.classList.add("category-grid");

    categories.forEach((cat, idx) => {
      const card = document.createElement("div");
      card.classList.add("category-card");

      card.innerHTML = `
        <img src="${cat.image}" alt="${cat.name}">
        <h3>${cat.name}</h3>
      `;

      card.addEventListener("click", () => renderProducts(idx));
      grid.appendChild(card);
    });

    content.appendChild(grid);
  }

  // Render Products inside a category
  function renderProducts(index) {
    const cat = categories[index];
    content.innerHTML = `
      <button id="backBtn">⬅ Back to Categories</button>
      <h2>${cat.name}</h2>
    `;

    const grid = document.createElement("div");
    grid.classList.add("product-grid");

    cat.products.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <span class="price">${item.price}</span>
      `;

      grid.appendChild(card);
    });

    content.appendChild(grid);

    document
      .getElementById("backBtn")
      .addEventListener("click", renderCategories);
  }

  // Start with categories
  renderCategories();
}
