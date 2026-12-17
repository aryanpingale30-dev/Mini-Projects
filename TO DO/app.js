let inp=document.querySelector("input");
let btn=document.querySelector("button");
let ul=document.querySelector("ul");
btn.addEventListener("click",function(){
    let li=document.createElement("li");
    ul.append(li);
    li.innerText=inp.value;
    inp.value="";
    let btn1=document.createElement("button");
    btn1.innerText="delete";
    btn1.classList.add("delete");
    li.appendChild(btn1);
})

ul.addEventListener("click",function(event){
    // console.dir(event.target.nodeName); // this give us the element on which we have target (element which we have select)
    if(event.target.nodeName=="BUTTON"){
        let para=event.target.parentElement;
        para.remove();
    }
})



//this only works for the already existing buttons in the html not for new buttons
// let delBtns=document.querySelectorAll(".delete");
// for(bt of delBtns){
//     bt.addEventListener("click",function(){
//         let par=this.parentElement;
//         par.remove();
//         // console.log(par);
//     })
    
// }
