let count=0
const countdisplay=document.getElementById("count-display");
const decresebtn=document.getElementById("decrease-btn");
const increasebtn=document.getElementById("increase-btn");
const resetbtn=document.getElementById("reset-btn");
function UpdateDisplay(){
  countdisplay.innerText=count;
}
increasebtn.addEventListener("click",function(){
  count++;
  UpdateDisplay();
  
});
decresebtn.addEventListener("click",function(){
  count--;
  UpdateDisplay();
});
resetbtn.addEventListener("click",function(){
count=0;
UpdateDisplay();
});
const darkmode=document.getElementById("theme-btn");
let ismy=false;
darkmode.addEventListener("click",function(){
    if (ismy===false){
  document.body.style.backgroundColor="white";
  ismy=true;
  }
  else{
    document.body.style.backgroundColor="black";
    ismy=false;
  }
});
const backcolor=document.getElementById("color-btn");
const colour=["red","black","blue","yellow"];
let index=0;
backcolor.addEventListener("click",function(){
document.body.style.backgroundColor=colour[index];
index++;
if(index>=colour.length){
  index=0;
}
});
    