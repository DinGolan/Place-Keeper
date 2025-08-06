/****************/
/* Place Keeper */
/****************/

'use strict';

// Constants //
const DEFAULT_LAT = 29.5577;
const DEFAULT_LNG = 34.9519;

// Global Variables //
var gMap          = undefined;
var gMarkers      = [];
var pendingLatLng = null;

// Function Implementations //
function onInit() {
    const user = userService.getUser();
    if (user) {
        document.documentElement.style.setProperty('--color-bg'  , user.bgColor  || '#ffffff');
        document.documentElement.style.setProperty('--color-text', user.txtColor || '#000000');
    }

    renderPlaces();
}

function onInitMap() {
    const elLatLng = { lat: DEFAULT_LAT, lng: DEFAULT_LNG }; // Default Location : Eilat //
    const elMap    = document.querySelector('.map');
    
    gMap = new google.maps.Map(elMap, {
        center: elLatLng,
        zoom: DEFAULT_ZOOM_VALUE
    });

    renderMarkers(); // Load Existing Markers When Map Initializes //

    gMap.addListener('click', event => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();

        onOpenPlaceModal(lat, lng);
    });
}

function renderPlaces() {
    const places  = placeService.getPlaces();
    if (!places.length) {
        const elPlaceList     = document.querySelector('.places-list');
        elPlaceList.innerHTML = '<p>No Places Found ...</p>';
        return; 
    }

    let strHTML = 
        `
        <table class="places-table">
            <thead>
                <tr>
                    <th>Place Name</th>
                    <th>Remove</th>
                    <th>Go</th>
                </tr>
            </thead>
            <tbody>
        `;
    
    strHTML += places.map(place => `
        <tr>
            <td>${place.name}</td>
            <td><button onclick="onRemovePlace('${place.id}')">X</button></td>
            <td><button onclick="onGoToPlace('${place.id}')">Go</button></td>
        </tr>
    `).join('');

    strHTML += '</tbody></table>';

    const elPlaceList     = document.querySelector('.places-list');
    elPlaceList.innerHTML = strHTML; 
}

function onRemovePlace(placeId) {
    placeService.removePlace(placeId);

    renderPlaces();
    renderMarkers();
}

function onGoToPlace(placeId) {
    const place = placeService.getPlaceById(placeId);
    if (!place) return;

    gMap.setCenter({ lat: place.lat, lng: place.lng });
    gMap.setZoom(place.zoom);
}

function onGetUserLocation() {
    if (!navigator.geolocation) {
        alert('[Error] Geolocation Not Supported ...');
        return;
    }

    navigator.geolocation.getCurrentPosition(onLocationSuccess, onLocationError);
}

function onLocationSuccess(pos) {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;

    gMap.setCenter({ lat, lng });
    gMap.setZoom(DEFAULT_ZOOM_VALUE);
}

function onLocationError(pos) {
    alert('[Error] Unable to Retrieve Your Location ...');
} 

function renderMarkers() {
    const places = placeService.getPlaces();

    gMarkers.forEach(marker => marker.setMap(null)); // Remove Previous Markers //

    // Add New Markers //
    gMarkers = places.map(place => {
        const MarkerPosition = {
            lat: place.lat,
            lng: place.lng
        };

        const markerOptions = {
            position: MarkerPosition,
            map: gMap,
            title: place.name
        };

        const currentMarker = new google.maps.Marker(markerOptions);
        
        return currentMarker;
    });
}

function onDownloadCSV() {
    const places = placeService.getPlaces();
    if (!places.length) return;

    const csvContent  = convertPlacesToCSV(places);                                  // Convert the places array into CSV format.
    const blob        = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' }); // Create a Blob object containing the CSV data.
    const url         = URL.createObjectURL(blob);                                   //  Generate a temporary URL pointing to the Blob object.
    const aElement    = document.createElement('a');                                 // Create a temporary <a> element to trigger the file download.
    aElement.href     = url;                                                         // Link to the Blob URL.
    aElement.download = 'places.csv';                                                // File name for download.
    aElement.click();                                                                // Programmatically click the link.

    URL.revokeObjectURL(url);                                                        // Release the Blob URL from memory.
}

function onOpenPlaceModal(lat, lng) {
    pendingLatLng = { lat, lng };
    
    const elModal = document.querySelector('.modal');
    elModal.classList.remove('hidden');
}

function onSavePlaceFromModal() {
    const name = document.querySelector('.place-name-input').value.trim();
    if (!name) return;

    placeService.addPlace(name, pendingLatLng.lat, pendingLatLng.lng, gMap.getZoom());

    renderPlaces();
    renderMarkers();

    closePlaceModal();
}

function onCancelPlaceModal() {
    closePlaceModal();
}

function closePlaceModal() {
    const elModal          = document.querySelector('.modal');
    const elPlaceNameInput = document.querySelector('.place-name-input'); 

    elModal.classList.add('hidden');
    elPlaceNameInput.value = '';

    pendingLatLng = null;
}