



function addCard() {
let input = document.querySelector(".input");
let cardNow = document.querySelector(".card-now");
let cardWaiting = document.querySelector(".card-waiting");

let btnAdd = document.querySelector(".addbtn").addEventListener("click", function() {
    let card = document.createElement("div");
    card.className = "card";
    let num = cardWaiting.querySelectorAll(".card").length + 1;
    card.innerText =  num + "# " + input.value;
    cardWaiting.appendChild(card);
});

let btnServe = document.querySelector(".add-card").addEventListener("click", function() {
    if (cardWaiting.children.length > 0) {
        let card = cardWaiting.children[0];
        card.classList.toggle("served");
        card.innerText = "Now Serving " + card.innerText;
        cardNow.appendChild(card);
    }

    

});

}

addCard();