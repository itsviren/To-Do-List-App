

let inputField = document.querySelector(".inputField");
let list = document.querySelector(".list");
let errorMsg = document.querySelector(".errorMsg");

function addTask(e){
    
    let text= inputField.value;
    text=text.trim();
    if(text===""){
       console.warn("Text field is empty");
       errorMsg.style.display="flex";
    
        saveData();
    }
    else{
        errorMsg.style.display="none";
   
    let addedTask = document.createElement("li");
    addedTask.textContent = text;
      list.appendChild(addedTask);

      let span = document.createElement("span");
      span.innerHTML = "\u00d7";
       addedTask.appendChild(span);

      inputField.value="";
     }
    saveData();
}

list.addEventListener("click",function(e){
    console.log(e);
    if(e.target.tagName =="LI"){
        e.target.classList.toggle("complete");
        saveData();
    }
    else if(e.target.tagName =="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data",list.innerHTML);
}

function showData(){
    list.innerHTML = localStorage.getItem("data");
}
 showData();
