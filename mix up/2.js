//loop in js

// // print 1 to 5
// for(let i=1; i<=5; i++){
//    console.log("apna college")
// }
// console.log("loop is end here")

// //calculate sum
// let sum =0;
// for(let i=1;i<=50;i++){
//     sum = sum + i;
// }
// console.log("your sum is",sum)


//@@@@@@@@@@@@@@@@@@@@@@@@ while loop    @@@@@@@@@@@@@@@@@@@@@@@@@@@

// let ic =1 ;
// while(ic<=5){
//     console.log(ic);
//     ic++
// }

// @@@@@@@@@@@@@@ do while loop @@@@@@@@@@@@@@@@@@@@@@@@@

// let i = 1;
// do {
//     console.log(i)
//     i++
// } while (i<=20);

// @@@@@@@@@@@@@@@@ for of loop @@@@@@@@@@@@@@@@@@@@@@@ 

// let forin = "java script";
// let length = 1;
// for (let val of forin) {
//     console.log(val)
//     length++
// }
// console.log("length is ",length)

// @@@@@@@@@@@@@@@ for in loop @@@@@@@@@@@@@@@@@@@0@

// let student = {
//     name : "noor",
//      age : 6,
//      cgpa : 9.56
// }
// for(let key in student){
//     console.log("key",key,"value",student[key])
// }

// @@@@@@@@@@@@@@@@ practise quesrtion 1 @@@@@@@@@@@@@@@@ 

// let i =1
// for( i=0;i<=100;i++){
//     if(i%2 ===0){
//         console.log(i)
//     }
// }

// @@@@@@@@@@@@@@@@ practise quesrtion 1 @@@@@@@@@@@@@@@@ 

// let gamnum = 20;
// let usernum = prompt("guess the number")
// while(usernum != gamnum){
//     usernum= prompt("  you entered a wrong number")
// }
// console.log("you enterder a right number")

// @@@@@@@@@@@@@@@@@@@  string method practice question @@@@@@@@@@@@@@@@@@@@ 

// let fullname = prompt("ENTER YOUR FULNAME WITHOUT SPACE");
// let username = "@" + fullname + fullname.length;
// console.log(username);

// @@@@@@@@@@@@@@@@@@@@@@ practice q @@@@@@@@@@@@@@@ 

// let item = ["90","40","68","90"];
// let i = 0;
// for(let val of item){
//     console.log(`value of index  ${i} = ${val}`)
//     let offer= val/10;
//     item[i] = item[i]-offer
//     console.log(item[i])
//     i++
// }

// @@@@@@@@@@@@@@@@@@@@@ practice q @@@@@@@@@@@@@@ 

// let city = ["lahore","islamabad","karachi","pishawer","sialqot"]
// console.log(city)
// city.shift();
// console.log(city)
// city.splice(2,1,"kasur")
// console.log(city)
// city.push("amazon")
// console.log(city)

// let marks = [97,86,67,45];
// let sum = 0;
// for( let value of marks){
//     sum += value;
// }
// let avg = sum/marks.length
// console.log(sum);

// let marks = [98,97,67,85,45]
// let sum = 0
// for(let i of marks){
//     sum += i 
// }
// let avg = sum/marks.length
// console.log(avg)


// let item = ["90","40","68","90"];
// let i = 0;
// for(let val of item){
//     console.log(`value of index  ${i} = ${val}`)
//     let offer= val/10;
//     item[i] = item[i]-offer
//     console.log(item[i])
//     i++
// } 

// @@@@@@@@@@@@@@@@@@@@@@@ arrow function ##########################

// const arrowfunc = (str)=>{
//     let count = 0;
//     for(char of str){
//      if(
//      char === "a" || char ==="e" || char === "i" || char==="o"||char ==="u")
//     {
//       count++;
//     }
//     }
//  console.log(count)
//  }
//  arrowfunc("hfdggiuysubjvcserue9of0ivjfyy")
 
//  const vowel = (str)=>{
//      let coil = 0    ;
//      for(char of str){
//          if(    char === "a" || char ==="e" || char === "i" || char==="o"||char ==="u"){
//              coil++
//          }
//      }
//   console.log(coil);
//  }
//  vowel("uuuuuu");
 
// let arr = ["banana","apple","grapes","kiwi","mango"]
// arr.forEach((val) => {
//  console.log(val.toUpperCase())   
// });

// let n = prompt("enter a number")
// let arr= []
// for(let i=1;i<=n;i++){
//      arr [i-1]=i
// };
// console.log(arr);

// let sum = arr.reduce((res,curr)=>{
//          return res +curr
// })
// console.log(sum)
// let of = prompt("enter a random number")
// let ass = []
// for(let i=1;i<=of;i++){
//  ass[i-1]=i
// } ;
// console.log(ass);


// !!!!!!!!!!!!!!! practice question @@@@@@@@@@@@@@@@@@@@@@ 
//


// let btn = document.createElement("button");
// btn.innerText= ("just click me")
// ;
// // let body =document.querySelector("body");
// // body.append(btn);

// btn.style.background= "Red" ;
// btn.style.color ="white";
// btn.style.marginRight ="80%";

// document.querySelector("body").prepend(btn);


// !!!!!!!!!!!!!!!!!!!!!!!! practice q !!!!!!!!!!!!!! 

// let btn = document.querySelector("button")
// let curmode= "light";
// btn.addEventListener("click",()=>{
//     if(curmode === "light"){
//         curmode = "dark"
//         document.querySelector("body").style.backgroundColor ="black"
//         document.querySelector("body").style.Color ="white"
//      }else{
//          curmode="light"
//          document.querySelector("body").style.backgroundColor ="white"
//         document.querySelector("body").style.Color ="black" 
//      }
//      console.log("curmode")
// })

// let btn = document.querySelector("button");
// let curmode = "light";
// let body =document.querySelector("body")
// btn.addEventListener("click",()=>{
//     if(curmode === "light"){
//         curmode="dark"
//         body.classList.add("dark")
//         body.classList.remove("light")
//     }else{
//         curmode="light"
//          body.classList.add("light")
//          body.classList.remove("dark")
//     }
//     console.log(curmode);
// });

// let btn = document.querySelector("button")
// let curmode = "light"
// let body= document.querySelector("body")
// btn.addEventListener("click",()=>{
//     if(curmode==='light'){
//         curmode="dark"
//         body.classList.remove("light")
//         body.classList.add("light")
//     } else{
//         curmode="dark"
//         body.classList.add("light")
//         body.classList.remove("dark")
//     }
// })     




// let ic =1 ;
// while(ic<=6){
//     console.log(" ${ic},i love you");
//     ic++
// }


// let ic =1 ;
// while(ic<=50){
//     console.log("i like your work",ic);
//     ic++
// }

// @@@@@@@@@@@@@@@@@@@@@@  tic tac toc game  @@@@@@@@@@@@@@@@@ 

// let boxes = document.querySelectorAll(".box")
// let reset = document.querySelector(".reset")
// let newbutton = document.querySelector("#new-btn")
// let msg = document.querySelector("#msg");
// let msgContainer = document.querySelector(".msg-container")
// let turn0 = true
// const winpattern = [
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8]
// ]

// const resetgame =()=>{
//     true0 = true
//     enabledbox()
//     msgContainer.classList.add("hide")
// };
// boxes.forEach((box)=>{
// box.addEventListener("click",()=>{
//     // console.log("box was clicked")
//     if(turn0){
//         box.innerText="O";
//         turn0 = false;
//     }else{
//         box.innerText="X"
//         turn0 = true;
//     }
//     box.disabled=true;

//     checkwinner();
// })
// })

// const disabledbox = ()=>{
//     for(let box of boxes){
//         box.disabled=true
//     }
// };
// const enabledbox = ()=>{
//     for(let box of boxes){
//         box.disabled=false
//         box.innerText=""
//     }
// };
// const showWinner =(winner)=>{
//     msg.innerText = `Congratulation, winner is ${winner}`;
//     msgContainer.classList.remove("hide");
//     disabledbox();
// }

// const checkwinner =()=>{
//     for(let pattern of winpattern){
//         let pos1Val = boxes[pattern[0]].innerText;
//         let pos2Val = boxes[pattern[1]].innerText;
//         let pos3Val = boxes[pattern[2]].innerText;
//     if(pos1Val != "" && pos2Val != "" && pos3Val !=""){
//         if(pos1Val === pos2Val && pos2Val === pos3Val){
//             // console.log("winner",pos1Val)
//             showWinner(pos1Val)
//         }
//     }     
//     }

// }
// newbutton.addEventListener("click",resetgame)
// reset.addEventListener("click",resetgame)

// !!!!!!!!!!!!!!!!!!! again ######################### 

// let boxes = document.querySelectorAll(".box");
// let reset = document.querySelector(".reset");
// let msg = document.querySelector("#msg");
// let msgContainer = document.querySelector(".msg-container");
// let newbutton = document.querySelector("#new-btn")
// let true0 = true;

// const winpattern = [
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8]
// ]
// const resetgame =()=>{
//     true0 = true
//     enabledbox()
//     msgContainer.classList.add("hide")
// };

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         if(true0){
//             box.innerText="O"
//             true0=false
  
//         }else{
//             box.innerText="X"
//             true0=true
     
//         }
//         box.disabled=true;
//         checkwinner();
//     })
// })

// const disabledbox = ()=>{
//     for(let box of boxes){
//         box.disabled=true
//     }
// };
// const enabledbox = ()=>{
//     for(let box of boxes){
//         box.disabled=false
//         box.innerText=""
//     }
// };
// const showWinner =(winner)=>{
//     msg.innerText = `Congratulation, winner is ${winner}`;
//     msgContainer.classList.remove("hide");
//     disabledbox();
// }

// const checkwinner =()=>{
//    for(let pattern of winpattern){
//     let pos1Val = boxes[pattern[0]].innerText;
//     let pos2Val = boxes[pattern[1]].innerText;
//     let pos3Val = boxes[pattern[2]].innerText;
//     if(pos1Val != "" && pos2Val != "" && pos3Val !="" ){
//         if(pos1Val === pos2Val && pos2Val === pos3Val){
//             showWinner(pos1Val)
//         }
//     }
//    }
// }
// newbutton.addEventListener("click",resetgame)
// reset.addEventListener("click",resetgame)


// document.getElementById('menu-toggle').addEventListener('click', () => {
//     document.querySelector('.nav-bar').classList.toggle('active');
//   });

  // ############ shoe cart ########### 

  document.addEventListener("DOMContentLoaded",()=>{
    const thumbnails = document.querySelectorAll('.product-thumb');
    const mainImage = document.getElementById('mainImage');
    const productContainer = document.querySelector(".product-container")
    const thumbnailContainer = document.getElementById("thumbnailContainer");
    const preBtn = document.querySelector(".pre-btn");
    const nextbtn = document.querySelector(".nextbtn");

    const droparea = document.getElementById("drop-area");
    const inputFile = document.getElementById("input-file");
    const imageView = document.getElementById("img-view");

    const cardlist = document.querySelector(".card-list");
    const pre2Btn = document.querySelector(".pre2-btn");
    const next2Btn = document.querySelector(".next2btn");

    // const billInput = document.getElementById("bill");
    // const tipbtn = document.getElementById("tip-btn");
    // const customBtn = document.getElementById("custom-tip");
    // const peopleInput = document.getElementById("people");
    // const tipAmount = document.getElementById("tip-amount");
    // const totalAmount = document.getElementById("total");
    // const resetBtn = document.getElementById("reset");
 
    // arrow sytem handle
    if(preBtn && nextbtn && productContainer){
     preBtn.addEventListener("click",()=>{
       productContainer.scrollBy({
         left:-200,
         behavior:"smooth"
       });
     });
 
     nextbtn.addEventListener("click",()=>{
       productContainer.scrollBy({
         left:200,
         behavior:"smooth"
       });
     });
    };
 
    //big pic to small pic

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            if (mainImage) {
                mainImage.src = this.src;
            }
        });
       });

 ///   drag and drp system

inputFile.addEventListener("change", function () {
  const file = inputFile.files[0];
  uploadImage(file);
});

// For dragover
droparea.addEventListener("dragover", function (e) {
  e.preventDefault();
  droparea.style.backgroundColor = "#e0f7ff";
});

// For drop
droparea.addEventListener("drop", function (e) {
  e.preventDefault();
  droparea.style.backgroundColor = "#fff";
  const file = e.dataTransfer.files[0];
  uploadImage(file);
});

// for img show in big-box

function uploadImage(file) {
  const imglink = URL.createObjectURL(file);
  imageView.style.backgroundImage = `url(${imglink})`;
  imageView.textContent = ""; // Remove icon and text

  // Create the main image immediately
mainImage.src = imglink;

// Create img element with thumbnail style
const thumbImg = document.createElement("img");
thumbImg.src = imglink;
thumbImg.alt = "Uploaded Image";
thumbImg.className = "product-thumb";

// Add click functionality to update main image
thumbImg.addEventListener("click", function () {
    mainImage.style.opacity = 0;
    setTimeout(() => {
        mainImage.src = imglink;
        mainImage.style.opacity = 1;
    }, 500);
    document.querySelectorAll(".small-box img").forEach(img => img.classList.remove("selected"));
    thumbImg.classList.add("selected");
});

// Create product-card div and append img inside a button
const productCard = document.createElement("div");
productCard.className = "product-card";

const button = document.createElement("button");

button.appendChild(thumbImg);
productCard.appendChild(button);
thumbnailContainer.appendChild(productCard);

}


// ####################### slider $$$$$$$$$$$$$$$$$$$$$$$ 

if (pre2Btn && next2Btn && cardlist) {
    pre2Btn.addEventListener("click", () => {
        cardlist.scrollBy({
            left: -200,
            behavior: "smooth"
        });
    });

    next2Btn.addEventListener("click", () => {
        cardlist.scrollBy({
            left: 200,
            behavior: "smooth"
        });
    });
} else {
    console.error("Slider buttons or card list not found");
}

// splitter
const billInput = document.getElementById("bill");
const tipbtn = document.querySelectorAll(".tip-btn");
const customBtn = document.getElementById("custom-tip");
const peopleInput = document.getElementById("people");
const tipAmount = document.getElementById("tip-amount");
const totalAmount = document.getElementById("total");
const resetBtn = document.getElementById("reset");


let  billValue =0;
let personValue = 1;
let tipValue = 0;

billInput.addEventListener("input",calculateTip);
peopleInput.addEventListener("input",calculateTip);
customBtn.addEventListener("input",setCustomTip);
resetBtn.addEventListener("click",resetCalculator);

tipbtn.forEach(button => {
  button.addEventListener("click",handleTipButtonClick)
});

function handleTipButtonClick(e){
  tipbtn.forEach(button => {
    button.classList.remove("active")
  });
  e.target.classList.add("active")
  tipValue=parseInt(e.target.value)
  customBtn.value="";
  calculateTip();
};

function setCustomTip(){
  tipValue=parseInt(customBtn.value)||0;
  tipbtn.forEach(button => {
    button.classList.remove("active")
    calculateTip()
  });
}

function calculateTip(){
  billValue=parseFloat(billInput.value)||0
  personValue = parseFloat(peopleInput.value)||1

  const tipPerPerson = (billValue*tipValue/100)/personValue;
  const totalPerPerson = (billValue+(billValue*tipValue/100)/personValue);

  tipAmount.textContent = `$${tipPerPerson.toFixed(2)}`
  totalAmount.textContent =`$${totalPerPerson.toFixed(2)}`
}

function resetCalculator(){
  peopleInput.value = "1";
  billInput.value = "";
  customBtn.value ="";
  tipAmount.textContent = '$0.00';
  totalAmount.textContent = '$0.00';
  
  tipbtn.forEach(button => {
    button.classList.remove("active");
  });
  billValue = 0;
  personValue = 1;
  tipValue = 0;
}

const addForm = document.querySelector('.add');
const list = document.querySelector('.todos');
const search = document.querySelector('.search input');

// Template function to generate HTML for a new todo
const generateTemplate = (todo) => {
  const html = `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <span>${todo}</span>
      <i class="far fa-trash-alt delete"></i>
    </li>
  `;
  list.innerHTML += html;
};

// Add todo event
addForm.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent form refresh
  const todo = addForm.add.value.trim(); // input value

  if (todo.length) {
    generateTemplate(todo); // add to list
    addForm.reset(); // clear input field
  }
});

// Delete todo
list.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete')) {
    e.target.parentElement.remove(); // remove <li>
  }
});

  });

