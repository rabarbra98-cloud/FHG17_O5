// Objekt struktur:
// {title = example, cost = x, img = link, description = lorem, atk = y, hp = z}

const submitButton = document.querySelector("#submitButton")
// console.log(submitButton)
const titleInput = document.querySelector("#titleInput")
const costInput = document.querySelector("#costInput")
const imgInput = document.querySelector("#imgInput")
const descriptionInput = document.querySelector("#descriptionInput")
const atkInput = document.querySelector("#atkInput")
const hpInput = document.querySelector("#hpInput")
const card = document.querySelector(".card")
const cardSection = document.querySelector("#cardSection")

let attributesList = {title:"example",cost:3,img:"example.jpg",description:"lorem",atk:5,hp:3}
const defaultAttributes = ["example","3","example.jpg","lorem","5","3"]
const operationOrder = {dataArea:[titleInput, costInput, imgInput, descriptionInput, atkInput, hpInput],
    attributeOrder: []}

submitButton.addEventListener("click", function(){
    operationOrder.attributeOrder = []
    for (let i=0; i<operationOrder.dataArea.length; i++) {
        if (operationOrder.dataArea[i].value) {
            operationOrder.attributeOrder.push(operationOrder.dataArea[i].value)} //Lagrer input data hvor mulig
         else {
            operationOrder.attributeOrder.push(defaultAttributes[i]) //Erstatter manglende verdier med default
        }}
        console.log(operationOrder.attributeOrder)
    
    attributesList.title= operationOrder.attributeOrder[0] //Oppdaterer egenskapene til kortet
    attributesList.cost= operationOrder.attributeOrder[1]
    attributesList.img= operationOrder.attributeOrder[2]
    attributesList.description= operationOrder.attributeOrder[3]
    attributesList.atk= operationOrder.attributeOrder[4]
    attributesList.hp= operationOrder.attributeOrder[5]
    
    let newCard = card  //Lager et nytt kort med egenskapene vi ønsker
    newCard.children[0].children[0].textContent = attributesList.title
    newCard.children[0].children[1].textContent = attributesList.cost
    newCard.children[1].src = attributesList.img
    newCard.children[2].textContent = attributesList.description
    newCard.children[3].children[0].textContent = attributesList.atk
    newCard.children[3].children[1].textContent = attributesList.hp
    // console.log(newCard)
    
    // const addCard = document.createElement(newCard)
    // cardSection.appendChild(addCard)     ?

    console.log(cardSection)

})