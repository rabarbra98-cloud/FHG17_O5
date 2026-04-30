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
const card = document.querySelector(".card")
const cardSection = document.querySelector("#cardSection")
const deleteExample = document.querySelector("#deleteExample")

let attributesList = {title:"example",cost:3,img:"example.jpg",description:"lorem",atk:5,hp:3}
const defaultAttributes = ["example","3","example.jpg","lorem","5","3"]
const operationOrder = {dataArea:[titleInput, costInput, imgInput, descriptionInput, atkInput, hpInput],
    attributeOrder: []}


function deleteCard(event){
    event.target.parentElement.parentElement.remove()
}
deleteExample.addEventListener("click",deleteCard)

submitButton.addEventListener("click", function(){
    operationOrder.attributeOrder = []
    for (let i=0; i<operationOrder.dataArea.length; i++) {
        if (operationOrder.dataArea[i].value) {
            operationOrder.attributeOrder.push(operationOrder.dataArea[i].value)} //Lagrer input data hvor mulig
         else {
            operationOrder.attributeOrder.push(defaultAttributes[i]) //Erstatter manglende verdier med default
        }}
        console.log(operationOrder.attributeOrder)
    
    const regex = new RegExp("\.jpg\/?|\.png\/?|\.jpeg\/?|\.gif\/?")    //Lager en regexp for å sjekke om input er sannsynligvis valid
    
    attributesList.title = operationOrder.attributeOrder[0] //Oppdaterer egenskapene til kortet
    attributesList.cost = operationOrder.attributeOrder[1]
    try {
    if (regex.test(operationOrder.attributeOrder[2])) {
      const checkResult = checkImage(operationOrder.attributeOrder[2])
      if(checkImage(operationOrder.attributeOrder[2])) {        //Har prøvd i timevis å få en boolean utav funksjonen, men får bare promise.                                    //promise. 
        attributesList.img = operationOrder.attributeOrder[2]}
    } else{
        attributesList.img = "example.jpg"
        console.log("Invalid link. Please use a .png, .jpg, .jpeg, or .gif link.")
    }} catch (error){
      attributesList.img = "example.jpg"
      console.log(error.message)
    }
    
    attributesList.description = operationOrder.attributeOrder[3]
    attributesList.atk = operationOrder.attributeOrder[4]
    attributesList.hp = operationOrder.attributeOrder[5]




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

    newCard.children[0].children[0].textContent = attributesList.title  //Oppdaterer egenskapene til ønsket
    newCard.children[0].children[1].textContent = attributesList.cost
    newCard.children[1].src = attributesList.img
    newCard.children[2].textContent = attributesList.description
    newCard.children[3].children[0].textContent = attributesList.atk
    newCard.children[3].children[1].textContent = "Delete"
    newCard.children[3].children[2].textContent = attributesList.hp

    newCard.children[3].children[1].addEventListener("click",deleteCard) //Lager funksjonell delete knapp
    
    cardSection.appendChild(newCard)
})