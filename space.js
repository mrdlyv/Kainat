const spaceData = [
    { name: "Mars", bio: { dist: "225M km", temp: "-65°C" } },
    { name: "Yupiter", bio: { dist: "778M km", temp: "-110°C" } },
    { name: "Saturn", bio: { dist: "1.4B km", temp: "-140°C" } },
    { name: "Venera", bio: { dist: "108M km", temp: "464°C" } }
];

const container = document.getElementById('galaxy');
const searchInput = document.getElementById('searchInput');

// Uçuşu başladan funksiya
function startFlight(planetName) {
    const statusDiv = document.getElementById('flightStatus');
    statusDiv.style.display = 'block';
    statusDiv.innerText = `🚀 ${planetName} istiqamətinə uçuş başladıldı...`;
}

function renderCard(item) {
    // Optional Chaining istifadəsi
    const dist = item.bio?.dist ?? "Məsafə naməlumdur";
    const temp = item.bio?.temp ?? "Temperatur naməlumdur";

    container.innerHTML = `
        <div class="planet-card">
            <h2 style="color:#00d2ff; margin-top:0;">${item.name}</h2>
            <p>Məsafə: <strong>${dist}</strong></p>
            <p>Temperatur: <strong>${temp}</strong></p>
            
            <button onclick="startFlight('${item.name}')">Uçuşu Başlat</button>
            
            <div id="flightStatus" class="status-msg"></div>
        </div>
    `;
}

searchInput.addEventListener('input', (e) => {
    const value = e.target.value.trim().toLowerCase();

    if (value === "") {
        container.innerHTML = "";
        return;
    }

    const found = spaceData.find(p => p.name.toLowerCase() === value);

    if (found) {
        renderCard(found);
    } else {
        container.innerHTML = `<p style="color:#666">Koordinatlar axtarılır...</p>`;
    }
});