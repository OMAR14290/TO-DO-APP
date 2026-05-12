const input = document.querySelector('input');
const btn = document.getElementById('btn');
const list = document.querySelector('ul');


btn.addEventListener('click', addTask);

function addTask(){
   if(input.value === ""){
       return
   }else{
      let items = document.createElement('li');
      items.textContent = input.value;
      list.appendChild(items);
      const del = document.createElement('span');
      del.textContent = "-";
      items.appendChild(del);
      save();
   }
   input.value = "";

   list.addEventListener("click", (e) => {
     if(e.target.tagName === "SPAN" ){
        e.target.parentElement.remove();
        save();
     }
     if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        save();
     }
     
     
     
   })
}



function save(){
  localStorage.setItem("data", list.innerHTML);
}

function Get(){
  list.innerHTML = localStorage.getItem("data");
}
Get();