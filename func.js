
{/* <li class="collection-item">
    List Item 1
    <a href="#" class="delete-item secondary-content test" title="im Link">
        <i class="fa fa-remove"></i>
    </a>
</li> */}

const ul=document.querySelector(".collection");
const input=document.querySelector("#task");
const bton=document.querySelector("#submit-btn");

input.addEventListener("keyup",function(e){
    if(e.key === "Enter") addtask();
  })
 
bton.addEventListener("click",addtask);


function addtask(){    
const li=document.createElement("li");
li.id="text";
li.className="collection-item";
li.innerText=input.value;

const link=document.createElement("a");
link.className="delete-item secondary-content test";


link.innerHTML=`<i class="fa fa-remove"></i>`;
li.appendChild(link);
ul.appendChild(li);
//clear the box
input.value="";
}

const btnn=document.querySelector("#btn-clear");
btnn.addEventListener("click",deletetasks);

function deletetasks(){
    ul.innerHTML="";
}

const toog = document.querySelector("#bts");
toog.addEventListener("click",color);



//Change background for all elements you want
const allElements = document.querySelectorAll(".container, .card, .collection-item, .card-content, .card-action");

let white = true;

function color(){
    allElements.forEach(el => {
        if(white){
            el.style.backgroundColor = "black";
            el.style.color = "white";
        }
        else {
            el.style.backgroundColor = "white";
            el.style.color = "black";
        }
    });
    
    white = !white;  // Toggle between true and false
}
// remove the list...
function removeElement(element){
    const parent=element.parentNode;
    if(parent){
        parent.removeChild(element);
    }
}

ul.addEventListener("click",function(e){
    if(e.target.classList.contains("fa-remove")){
        const li=e.target.parentNode.parentNode;
        removeElement(li);
    }

});






  


