const btn = document.querySelector("button");
const main = document.querySelector("main");



btn.addEventListener("click", ()=>{

    var div = document.createElement("div");
    div.style.width= "50px";
    div.style.height= "50px";
    
    div.style.position = 'absolute';
    var rot = Math.random()*360;
    var c1 = Math.floor(Math.random()*255);
    var c2 = Math.floor(Math.random()*255);
    var c3 = Math.floor(Math.random()*255);
    
    div.style.backgroundColor= `rgb(${c1},${c2},${c3})`;
    var x = Math.random()*100;
    var  y  = Math.random()*100;
    div.style.left = x+"%";
    div.style.top = y+"%";
    div.style.rotate = rot+'deg';

    main.appendChild(div);

   

  

})