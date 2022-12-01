//exercice 1

monBouton = document.querySelectorAll('input');

monBouton.addEventListener("click", lancerDe);
let retouràlaligne = document.createElement('br');
document.body.appendChild(retouràlaligne);

let moyenne = document.createElement('p');
moyenne.innerText = "Moyenne du dernier lancé: "
document.body.appendChild(moyenne);

let bonus = []
function lancerDe() {
for(let i = 0; i<50; i++){
    let chiffre = Math.floor(Math.random() *7 +1)
    bonus.push(chiffre)
    let dernier_nombre = bonus[bonus.length-2]
    monImg = document.createElement ('img')
    if (chiffre == 7) {
        monImg.setAttribute('src', `imagesg/monstre.png`)

    } else if (chiffre == dernier_nombre){
        monImg.setAttribute('src', `images/monstre.png`)
    } else {
        monImg.setAttribute('src', `./images/${chiffre}.png`)
    }
    document.body.appendChild(monImg)
}
    moyenne.innerText = `Moyenne du derner lancé :` ${calculerMoyenne}
}

function calculerMoyenne(tableau) {
    let somme = 0;
    for(let i = 0; i < tableau.length; i ++) {
        somme += tableau [i]
    }
    return Math.round(somme/tableau.length)
}

