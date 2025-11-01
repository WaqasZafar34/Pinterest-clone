const pins = [
  { title: "Mountain View", author: "Ayesha", img: "https://picsum.photos/300/400?random=1" },
  { title: "City Life", author: "Bilal", img: "https://picsum.photos/300/450?random=2" },
  { title: "Fresh Coffee", author: "Sara", img: "https://picsum.photos/300/350?random=3" },
  { title: "Beach Time", author: "Hassan", img: "https://picsum.photos/300/420?random=4" },
  { title: "Creative Desk", author: "Waqas", img: "https://picsum.photos/300/380?random=5" },
  { title: "Food Heaven", author: "Zara", img: "https://picsum.photos/300/460?random=6" },
  { title: "Sunset Glow", author: "Omar", img: "https://picsum.photos/300/410?random=7" },
  { title: "Street Lights", author: "Lina", img: "https://picsum.photos/300/370?random=8" },
];

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("search");

// Display pins
function displayPins(filteredPins) {
  gallery.innerHTML = "";
  filteredPins.forEach(pin => {
    const card = document.createElement("div");
    card.className = "pin";
    card.innerHTML = `
      <img src="${pin.img}" alt="${pin.title}">
      <div class="pin-info">
        <h3>${pin.title}</h3>
        <p>by ${pin.author}</p>
      </div>
    `;
    gallery.appendChild(card);
  });
}

// Filter pins by title or author
searchInput.addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  const filtered = pins.filter(
    p => p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)
  );
  displayPins(filtered);
});

displayPins(pins);
