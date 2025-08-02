//selecting the popupbutton popup overlay boc
var popup_overlay=document.querySelector(".popup-overlay")
var popup_box=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click",function(){
    popup_overlay.style.display="block"
    popup_box.style.display="block"
})

//selecting the popup cancel to remove
var cancelbook=document.getElementById("cancel-book")
cancelbook.addEventListener("click",function(event){
    event.preventDefault()
    popup_overlay.style.display="none"
    popup_box.style.display="none"

})

//book container select , add button,booktitle,bookwriter,description
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var bookinput=document.getElementById("book-input")
var writerinput=document.getElementById("writer-input")
var descriptioninput=document.getElementById("description-input")


addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${bookinput.value}</h2>
        <h5>${writerinput.value}</h5>
        <p>${descriptioninput.value}</p>
        <button onclick="deletebook(event)">delete</button>`
    container.append(div)
    popup_overlay.style.display="none"
    popup_box.style.display="none"

})

//delete usages
function deletebook(event){
    event.target.parentElement.remove()
}