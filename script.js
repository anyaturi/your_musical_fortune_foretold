const tarotCards = [
  {
    name: "The Sun",
    image: "the-sun.png",
    reading: "A little sunshine is finding its way toward you. This is a time for joy, confidence, new experiences, and appreciating the little things. Let yourself enjoy what's coming.",
    playlist: "Golden Hour",
    description: "For sunny days, happy thoughts, and feeling like everything is possible.",
    link: "https://open.spotify.com/"
  },
  {
    name: "The Star",
    image: "the-star.png",
    reading: "The Star represents hope, inspiration, and new possibilities. Even when things feel uncertain, there is always something beautiful ahead. Keep believing in the things that make you excited.",
    playlist: "Written in the Stars",
    description: "For dreamy nights, hopeful thoughts, and a little bit of magic.",
    link: "https://open.spotify.com/"
  },
  {
    name: "The Lovers",
    image: "the-lovers.png",
    reading: "This card is all about connection. It reminds you to appreciate the people who make life special, stay true to yourself, and make room for meaningful relationships.",
    playlist: "Love Letters",
    description: "For romance, friendship, butterflies, and all kinds of love.",
    link: "https://open.spotify.com/"
  },
  {
    name: "The Fool",
    image: "the-fool.png",
    reading: "A new adventure might be closer than you think. The Fool represents fresh starts, curiosity, and taking a chance on something unfamiliar. Don't be afraid to embrace the unexpected.",
    playlist: "Life Is an Adventure",
    description: "For spontaneous adventures, new beginnings, and main character moments.",
    link: "https://open.spotify.com/"
  },
  {
    name: "The Moon",
    image: "the-moon.png",
    reading: "The Moon invites you to trust your imagination and listen to your intuition. Not everything needs to make sense immediately. Sometimes the most interesting discoveries happen in the unknown.",
    playlist: "2 AM Thoughts",
    description: "For late-night drives, daydreams, and getting lost in your thoughts.",
    link: "https://open.spotify.com/"
  },
  {
    name: "The Empress",
    image: "the-empress.png",
    reading: "The Empress represents creativity, abundance, and self-expression. Make time for the things you love, appreciate the beauty around you, and let your creativity take up space.",
    playlist: "In My Own World",
    description: "For creative energy, beautiful things, and romanticizing everyday life.",
    link: "https://open.spotify.com/"
  }
];

// Get website elements
const welcomeScreen = document.getElementById("welcome-screen");
const readingScreen = document.getElementById("reading-screen");
const resultScreen = document.getElementById("result-screen");

const beginButton = document.getElementById("begin-button");
const restartButton = document.getElementById("restart-button");
const cardContainer = document.getElementById("card-container");

// Shuffle cards and choose three
function getRandomCards() {
  const shuffled = [...tarotCards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

// Begin the reading
beginButton.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  readingScreen.classList.remove("hidden");
  showCards();
});

// Display three face-down cards
function showCards() {
  cardContainer.innerHTML = "";

  const selectedCards = getRandomCards();

  selectedCards.forEach((card) => {
    const cardElement = document.createElement("button");

    cardElement.className = "tarot-card";
    cardElement.type = "button";
    cardElement.innerHTML = `<img src="images/card-back.png" alt="Face-down tarot card">`;

    cardElement.addEventListener("click", () => {
      revealCard(card);
    });

    cardContainer.appendChild(cardElement);
  });
}

// Reveal the selected card
function revealCard(card) {
  readingScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  document.getElementById("revealed-card").innerHTML = `
    <img src="images/${card.image}" alt="${card.name} tarot card">
  `;

  document.getElementById("card-title").textContent = card.name;
  document.getElementById("card-reading").textContent = card.reading;

  document.getElementById("playlist-title").textContent = card.playlist;
  document.getElementById("playlist-description").textContent = card.description;

  const playlistLink = document.getElementById("playlist-link");
  playlistLink.href = card.link;
}

// Draw again
restartButton.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  readingScreen.classList.remove("hidden");
  showCards();
});
