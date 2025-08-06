/****************/
/* Place Keeper */
/****************/

'use strict';

// Constants //
const PLACE_STORAGE_KEY  = 'placeDB';
const DEFAULT_ZOOM_VALUE = 15;

// Global Variables //
var gPlaces = undefined;

window.placeService = {
    getPlaces,
    removePlace,
    addPlace,
    getPlaceById
};

// Main //
_createPlaces();

// Function Implementations //
function getPlaces() {
    return gPlaces;
}

function removePlace(placeId) {
    gPlaces = gPlaces.filter(place => place.id != placeId);
    _savePlaces();
}

function addPlace(name, lat, lng, zoom = DEFAULT_ZOOM_VALUE) {
    const place = _createPlace(name, lat, lng, zoom);
    gPlaces.push(place);
    _savePlaces();
}

function getPlaceById(placeId) {
    return gPlaces.find(place => place.id === placeId);
}

function convertPlacesToCSV(places) {
    const headers    = ['Name', 'Latitude', 'Longitude', 'Zoom'];
    const rows       = places.map(place => [place.name, place.lat, place.lng, place.zoom]);
    const headerLine = headers.join(',');
    const rowsLines  = rows.map(row => row.join(','));
    const csvLines   = [headerLine, ...rowsLines];

    return csvLines.join('\n');
}

function _createPlace(name, lat, lng, zoom) {
    return {
        id: utilService.generateId(),
        name,
        lat,
        lng,
        zoom
    };
}

function _createPlaces() {
    gPlaces = utilService.loadFromStorage(PLACE_STORAGE_KEY);
    if (!gPlaces) {
        gPlaces = [
            _createPlace('Eilat'   , 29.5577, 34.9519),
            _createPlace('Tel Aviv', 32.0853, 34.7818)
        ];
        _savePlaces();
    }
}

function _savePlaces() {
    utilService.saveToStorage(PLACE_STORAGE_KEY, gPlaces);
}