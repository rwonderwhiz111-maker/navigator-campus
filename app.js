// Sample building data
const buildings = [
  { name: "Library", description: "Main library with study spaces.", lat: 40.7128, lng: -74.0060 },
  { name: "Science Hall", description: "Science faculty and labs.", lat: 40.7135, lng: -74.0055 },
  { name: "Student Center", description: "Food court and recreation.", lat: 40.7130, lng: -74.0070 }
];

// Initialize map
const map = L.map('map').setView([40.7128, -74.0060], 17);

// Use OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let markers = [];

// Add markers
buildings.forEach(building => {
  const marker = L.marker([building.lat, building.lng])
    .addTo(map)
    .bindPopup(`<b>${building.name}</b><br>${building.description}`);
  markers.push({ marker, ...building });
});

// Search functionality
const searchInput = document.getElementById('search');
searchInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  markers.forEach(obj => {
    if (obj.name.toLowerCase().includes(query)) {
      obj.marker.openPopup();
      map.setView([obj.lat, obj.lng], 18);
    } else {
      obj.marker.closePopup();
    }
  });
});