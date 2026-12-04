import { avengersData } from "./avengers-data.js";

const avengerInfoDiv = document.getElementById("avenger-info");

function getAvengerInfoHTML(avenger) {
  const character = avengersData[avenger];

  return `
    <h2>${character.heroName}</h2>

    <p><strong>Real Name:</strong> ${character.realName}</p>

    <div class="character-images">
      ${character.imgUrls
        .map((imgUrl) => `<img src="${imgUrl}" alt="${character.heroName}" />`)
        .join("")}
    </div>

    <h3>Powers</h3>
    <ul>
      ${character.powers.map((power) => `<li>${power}</li>`).join("")}
    </ul>

    <p><strong>Weapon:</strong> ${character.weapon}</p>

    <h3>Abilities</h3>
    <ul>
      ${character.abilities.map((ability) => `<li>${ability}</li>`).join("")}
    </ul>

    <p><strong>Personality:</strong> ${character.personality}</p>

    <p><strong>Occupation:</strong> ${character.occupation}</p>

    <p><strong>Fun Fact:</strong> ${character.funFact}</p>

    <p><strong>Catchphrase:</strong> ${character.catchphrase}</p>
  `;
}

function handleAvengerClick(avenger) {
  console.log(avengersData[avenger]);
  if (avengersData[avenger] === undefined) {
    alert("Not an original avenger.");
    return;
  }

  avengerInfoDiv.innerHTML = getAvengerInfoHTML(avenger);
}

// as we have defined this js file as a module we need to save this function in global object (window) so that HTML can access it.
window.handleAvengerClick = handleAvengerClick;

imageMapResize();
