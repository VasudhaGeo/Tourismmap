var map = L.map("map", {
    zoomControl: true
}).setView([28.6139, 77.2090], 11);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap Contributors"
}).addTo(map);

var locations = [
    {
        value: "delhi",
        name: "Delhi, India",
        lat: 28.6139,
        lng: 77.2090,
        zoom: 13,
        details: "Explore Delhi's heritage sites, markets, and food streets.",
        area: "Connaught Place"
    },
    {
        value: "mumbai",
        name: "Mumbai, India",
        lat: 19.0760,
        lng: 72.8777,
        zoom: 13,
        details: "Visit Marine Drive, Gateway of India, and the city's coastal charm.",
        area: "Marine Drive"
    },
    {
        value: "goa",
        name: "Goa, India",
        lat: 15.2993,
        lng: 74.1240,
        zoom: 13,
        details: "Enjoy beaches, nightlife, and scenic coastal villages.",
        area: "Baga Beach"
    },
    {
        value: "jaipur",
        name: "Jaipur, India",
        lat: 26.9124,
        lng: 75.7873,
        zoom: 13,
        details: "Discover pink city palaces and vibrant bazaars.",
        area: "Hawa Mahal"
    }
];

var marker = L.marker([28.6139, 77.2090], {
    icon: L.divIcon({
        className: "custom-marker",
        html: '<i class="fa-solid fa-location-dot"></i>'
    })
}).addTo(map);

marker.bindPopup("<b>Delhi, India</b><br>Capital city and tourism hub");

var select = document.getElementById("locationSelect");
var locationName = document.querySelector(".location-name");
var locationDetails = document.getElementById("locationDetails");
var infoTitle = document.querySelector(".info-card h3");
var infoText = document.querySelector(".info-card p");

function updateLocation(value) {
    var selected = locations.find(item => item.value === value);
    if (!selected) return;

    map.setView([selected.lat, selected.lng], selected.zoom, {
        animate: true,
        duration: 1.2
    });

    marker.setLatLng([selected.lat, selected.lng]);
    marker.bindPopup("<b>" + selected.name + "</b><br>" + selected.details);
    marker.openPopup();

    locationName.innerHTML = "<strong>" + selected.name + "</strong>";
    locationDetails.textContent = selected.details;
    infoTitle.textContent = "Selected Area";
    infoText.textContent = selected.area;
}

select.addEventListener("change", function () {
    updateLocation(this.value);
});

var locateControl = L.Control.extend({
    options: {
        position: "topright"
    },
    onAdd: function () {
        var container = L.DomUtil.create("div", "leaflet-bar");
        var button = L.DomUtil.create("a", "locate-btn", container);
        button.href = "#";
        button.title = "Go to selected location";
        button.innerHTML = '<i class="fa-solid fa-location-dot"></i>';

        L.DomEvent.on(button, "click", L.DomEvent.stopPropagation)
            .on(button, "click", L.DomEvent.preventDefault)
            .on(button, "click", function () {
                var currentValue = select.value;
                updateLocation(currentValue);
            });

        return container;
    }
});

map.addControl(new locateControl());

updateLocation("delhi");