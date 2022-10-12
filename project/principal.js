/*==================
Possible de mettre ce truc
sur plusieurs lignes
évite deprendre des notes sur un autre programme
on se perd moins
==============*/

//n'est pas indiqué sur le navigateur
console.log(document.querySelector("title").innerHTML);
//ajouter une image directement depuis JS

//créer une balise image
let maBaliseImage = document.createElement("image");
//ajouter un attribut
maBaliseImage.setAttribute(
    "src","lienimage"
);
//ajouter cet élément à la page
document.querySelector("body").appendChild(maBaliseImage)

document.querySelector("h1").classList.add("bleu");