let btn = document.querySelector ("input");

btn.addEventListener("click", LancerDES);
function LancerDES(){
    let nombre = Math.floor(Math.random() *6 ) +1;

    let monDe = document.createElement("img");
    monDe.setAttribute("src","images/" + nombre +".jpg");
   // monDe.setAttribute("src",`${nombre}.png`);

   document.body.appendChild(monDe);


  }




