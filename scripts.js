const form = document.getElementById("form")
const input = document.getElementById("input")
const ul = document.getElementById("list")
const removeAlert = document.getElementById("removeItem")

const regexOnlyLetters = /^[a-zA-Z ]+$/

var p = document.createElement("p")
const newButton = document.createElement("button")
newButton.textContent = "Excluir"
const newCheckbox = document.createElement("input")
newCheckbox.type = "checkbox"
const newDiv = document.createElement("div")
newDiv.classList.add("itemList")
const newLi = document.createElement("li")

form.addEventListener("submit", (e) => {
  e.preventDefault()
  const text = input.value;
  if(regexOnlyLetters.test(text)){
    var p = document.createElement("p")
    const newButton = document.createElement("button")
    const newImg = document.createElement("img")
    newImg.src = "./assets/button.png"
    const newCheckbox = document.createElement("input")
    newCheckbox.type = "checkbox"
    const newDiv = document.createElement("div")
    newDiv.classList.add("itemList")
    const newLi = document.createElement("li")

    p.textContent = text
    newDiv.appendChild(newCheckbox)
    newDiv.appendChild(p)
    newButton.appendChild(newImg)
    newDiv.appendChild(newButton)
    newButton.classList.add("excludeButton")
    newLi.appendChild(newDiv)
    ul.appendChild(newLi)
    input.value = ""
  }else {
    alert("Somente letras são aceitas")
  }
})

ul.addEventListener("click", (e) => {
  if(e.target.tagName === "IMG") {
    const li = e.target.closest("li")
    li.remove()
    removeAlert.classList.remove("hidden")
    removeAlert.classList.add("removeItem")
    setTimeout(() => {
      removeAlert.classList.add("hidden")
    }, 1500)
  }
  if (e.target.tagName === "INPUT"){
    const check = e.target.closest("input")
    const li = e.target.closest("li")
    if(check.checked) {
      li.classList.add("liChecked")
    }else{
      li.classList.remove("liChecked")
    }
  }
})



removeAlert.addEventListener("click", (e) => {
  if(e.target.tagName === "IMG") {
    removeAlert.classList.add("hidden")
  }
})