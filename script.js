const formulaire = document.getElementById("formulaire-recrutement");

formulaire.addEventListener("submit", async function(e){
e.preventDefault();

const pseudo = document.getElementById("pseudo").value;
const classe = document.getElementById("classe").value;
const niveau = document.getElementById("niveau").value;
const discord = document.getElementById("discord").value;
const age = document.getElementById("age").value;
const metier = document.getElementById("metier").value || "Non renseigné";
const experience = document.getElementById("experience").value;
const micro = document.getElementById("micro").value;
const motivation = document.getElementById("motivation").value;

const webhookURL = "https://discordapp.com/api/webhooks/1521119211605200910/-yHeSwrCBvaX_eGFHo20ZkoDhWZKyIE3H_cdYNFgJFY8WaJt14d-BYGDsAv9WCBKQmda";

const message = {
content: "📨 **Nouvelle candidature Puenta**",
embeds: [{
title: "⚔️ Candidature Guilde Puenta",
color: 3447003,
fields: [
{ name: "👤 Pseudo", value: pseudo },
{ name: "🛡️ Classe", value: classe },
{ name: "⭐ Niveau", value: niveau },
{ name: "💬 Discord", value: discord },
{ name: "🎂 Âge", value: age },
{ name: "⚒️ Métiers", value: metier },
{ name: "🎮 Expérience", value: experience },
{ name: "🎤 Micro", value: micro },
{ name: "❤️ Motivation", value: motivation }
],
footer: {
text: "Serveur Kelerog • DOFUS Touch"
}
}]
};

try {
await fetch(webhookURL, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(message)
});

alert("Candidature envoyée sur Discord !");
formulaire.reset();

} catch (error) {
alert("Erreur : la candidature n'a pas été envoyée.");
console.error(error);
}
});fetch("annonces.json")
.then(response => response.json())
.then(annonces => {
const liste = document.getElementById("liste-annonces");

annonces.forEach(annonce => {
const bloc = document.createElement("div");
bloc.className = "annonce-card";

bloc.innerHTML = `
<h3>${annonce.titre}</h3>
<span>${annonce.date}</span>
<p>${annonce.texte}</p>
`;

liste.appendChild(bloc);

});

});