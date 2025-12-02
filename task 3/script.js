const data = [
    {
        id: 1,
        name: "Burger",
        description: "Classic beef burger with cheese.",
        price: 80,
        image: "burger.jpg"
    },
    {
        id: 2,
        name: "Pizza",
        description: "Cheese pizza with tomato sauce.",
        price: 120,
        image: "pizza.jpg"
    },
    {
        id: 3,
        name: "Burger",
        description: "Double beef burger with lettuce.",
        price: 95,
        image: "burger.jpg"
    },
    {
        id: 4,
        name: "Pizza",
        description: "Pepperoni pizza with extra cheese.",
        price: 140,
        image: "pizza.jpg"
    },
    {
        id: 5,
        name: "Burger",
        description: "Chicken burger with spicy sauce.",
        price: 75,
        image: "burger.jpg"
    },
    {
        id: 6,
        name: "Pizza",
        description: "Vegetarian pizza with olives and mushrooms.",
        price: 110,
        image: "pizza.jpg"
    },
    {
        id: 7,
        name: "Burger",
        description: "Smoky BBQ beef burger.",
        price: 90,
        image: "burger.jpg"
    },
    {
        id: 8,
        name: "Pizza",
        description: "Four cheese pizza.",
        price: 150,
        image: "pizza.jpg"
    },
    {
        id: 9,
        name: "Burger",
        description: "Crispy chicken burger with mayo.",
        price: 85,
        image: "burger.jpg"
    },
    {
        id: 10,
        name: "Pizza",
        description: "Margherita pizza baked in stone oven.",
        price: 100,
        image: "pizza.jpg"
    }
];



function craeteCards() {
    let dad = document.querySelector('.menu');



    for (let i = 0; i < data.length; i++) {
        let card = document.createElement('div');
        card.classList.add('card');
        let image = document.createElement('img');
        let name = document.createElement('h2');
        let description = document.createElement('p');
        let price = document.createElement('h3');

        image.src = data[i].image;
        name.textContent = data[i].name;
        description.textContent = data[i].description;
        price.textContent = "Price: " + data[i].price + " EGP";
        card.append(image, name, description, price);
        dad.appendChild(card);

    }

}
 craeteCards();
