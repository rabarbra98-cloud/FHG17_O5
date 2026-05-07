// Objekt struktur:
// {title = example, cost = x, img = link, description = lorem, atk = y, hp = z}


// Source - https://stackoverflow.com/a/68118683
// Posted by galaxy_01
// Retrieved 2026-04-30, License - CC BY-SA 4.0

async function checkImage(url){

  const res = await fetch(url)
  const buff = await res.blob();
  // console.log(url)
  // console.log(buff.type.startsWith("image/"))
  const result = buff.type.startsWith('image/')
  if (result) {
    return true
  } else {
    return false
  }}

const testVar = "example.jpg"
console.log(await checkImage(testVar))

const submitButton = document.querySelector("#submitButton")
const titleInput = document.querySelector("#titleInput")
const costInput = document.querySelector("#costInput")
const imgInput = document.querySelector("#imgInput")
const descriptionInput = document.querySelector("#descriptionInput")
const atkInput = document.querySelector("#atkInput")
const hpInput = document.querySelector("#hpInput")
const cardSection = document.querySelector("#cardSection")
const inputError = document.querySelector("#inputError")
const footerButton = document.querySelector(".footerButton")
const listContainer = document.querySelector(".listContainer")


const defaultAttributes = ["Unnamed","3","example.jpg","lorem","5","3"]
const operationOrder = {dataArea:[titleInput, costInput, imgInput, descriptionInput, atkInput, hpInput],
    cardAttributes: []}

let cardDatabase = [{   //Eksempelkort
  title: "example1",
  cost: "3",
  img: "example.jpg",
  description: "A creature of such staggering beauty that all who behold it will lose their mind.",
  atk: "5",
  hp: "3"
},{
  title: "Crimson Chin",
  cost: "2",
  img: "cc.gif",
  description: "He's traumatised. But he can still serve as a meatshield.",
  atk: 0,
  hp: 6
},{
  title: "An actual dinosaur",
  cost: "1",
  img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Bee_hummingbird_%28Mellisuga_helenae%29_adult_male_in_flight-cropped.jpg/960px-Bee_hummingbird_%28Mellisuga_helenae%29_adult_male_in_flight-cropped.jpg",
  description: "Don't let his diminuitive size fool you. This is literally a dinosaur, he's not extinct, he can fly, and he's coming for you. (img credit:Charles J. Sharp, CC BY-SA 4.0 <https://creativecommons.org/licenses/by-sa/4.0>, via Wikimedia Commons)",
  atk: 1,
  hp: 1
},{
  title: 'William "Cobb" Cornelius Jr.',
  cost: "4",
  img: "Willport.png",
  description: "Born to a mercenary, educated by his merchant father, William is no stranger to hardship or penmanship. He wields the pen and blade with equal grace.",
  atk: 4,
  hp: 5
}]
//

// Programmerer delete-knapp
function deleteCard(event){
    event.target.parentElement.parentElement.remove()
}
//

//Funksjon som setter opp et card element med egenskaper fra input objekt
const makeNewCard = function(cardObject){
  const newCard = document.createElement("div") //Lager et nytt kort-objekt
    newCard.classList.add("card")
    newCard.appendChild(document.createElement("div"))
    newCard.appendChild(document.createElement("img"))
    newCard.appendChild(document.createElement("p"))
    newCard.appendChild(document.createElement("div"))
    newCard.children[0].classList.add("cardHeader")
    newCard.children[0].appendChild(document.createElement("p"))
    newCard.children[0].appendChild(document.createElement("p"))
    newCard.children[0].children[0].classList.add("cardTitle", "flexCenter")
    newCard.children[0].children[1].classList.add("cardCost", "flexCenter")
    newCard.children[1].classList.add("cardImg")
    newCard.children[2].classList.add("cardDescription")
    newCard.children[3].appendChild(document.createElement("p"))
    newCard.children[3].appendChild(document.createElement("button"))
    newCard.children[3].appendChild(document.createElement("p"))
    newCard.children[3].classList.add("cardStatLine")
    newCard.children[3].children[0].classList.add("cardAtk","flexCenter")
    newCard.children[3].children[1].classList.add("deleteButton")
    newCard.children[3].children[2].classList.add("cardHP","flexCenter")
    newCard.children[0].children[0].textContent = cardObject.title  //Oppdaterer egenskapene til ønsket
    newCard.children[0].children[1].textContent = cardObject.cost
    newCard.children[1].src = cardObject.img
    newCard.children[2].textContent = cardObject.description
    newCard.children[3].children[0].textContent = cardObject.atk
    newCard.children[3].children[1].textContent = "Delete"
    newCard.children[3].children[2].textContent = cardObject.hp

    newCard.children[3].children[1].addEventListener("click",deleteCard) //Lager funksjonell delete knapp

    return newCard
}
//

// Tar inn en liste og lager en object med riktig format
const createCardObject = function(attributes) {
  let cardObject = {}
  cardObject.title = attributes[0]
  cardObject.cost = attributes[1]
  cardObject.img = attributes[2]
  cardObject.description = attributes[3]
  cardObject.atk = attributes[4]
  cardObject.hp = attributes[5]

  return cardObject
}
//

// Lager en funksjon som legger til et kort i footer-listen som kan kopiere tidligere kort
const copyCard = function(event) {
  console.log(event)
}
//

// Genererer eksempelkort og footer liste fra databasen
cardDatabase.forEach(function(card){              // Hadde vært artig å gjøre slik at du kan lage ny kopi av et kort ved å trykke
  const updateListContainer = document.createElement("li") // på navnet, men tror det tar litt lengre tid enn det er verd for nå
  updateListContainer.textContent = card.title
  updateListContainer.addEventListener("click", copyCard)
  listContainer.appendChild(updateListContainer)
  cardSection.appendChild(makeNewCard(card))
})
//

// Funksjon til submit knappen
submitButton.addEventListener("click", function(){
    operationOrder.cardAttributes = []
    for (let i=0; i<operationOrder.dataArea.length; i++) {
        if (operationOrder.dataArea[i].value) {
            operationOrder.cardAttributes.push(operationOrder.dataArea[i].value)} //Lagrer input data hvor mulig
         else {
            operationOrder.cardAttributes.push(defaultAttributes[i]) //Erstatter manglende verdier med default
        }}
    
    const regex = new RegExp("\.jpg\/?|\.png\/?|\.jpeg\/?|\.gif\/?")    //Lager en regexp for å sjekke om input er sannsynligvis valid

    try {
    if (regex.test(operationOrder.cardAttributes[2])) {
      const checkResult = checkImage(operationOrder.cardAttributes[2])
      if(checkImage(operationOrder.cardAttributes[2])) {        //Har prøvd i timevis å få en boolean utav funksjonen, men får bare promise.
      }
        inputError.classList.add("displayNone")
    } else{
        operationOrder.cardAttributes[2] = "example.jpg"
        inputError.classList.remove("displayNone")
    }} catch (error){
      operationsOrder.cardAttributes[2] = "example.jpg"
      console.log(error.message)
    }
    const newestCardObject = createCardObject(operationOrder.cardAttributes)
    const newCard = makeNewCard(newestCardObject)
    cardDatabase.push(newestCardObject)
    cardSection.appendChild(newCard)

    const updateListContainer = document.createElement("li")
    updateListContainer.textContent = newestCardObject.title
    listContainer.appendChild(updateListContainer)
})
//

// Viser listen over kortene i databasen
footerButton.addEventListener("click",function(){
  listContainer.classList.toggle("displayNone")
})