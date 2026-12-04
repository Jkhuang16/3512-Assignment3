const fs = require("fs");
const path = require("path");
const express = require("express");
const app = express();

// const jsonArtistPath = path.join(__dirname, 'data', 'artists.json');
// const jsonArtistData = fs.readFileSync(jsonArtistPath, 'utf8');
// const artists = JSON.parse(jsonArtistData);

// const jsonGalleryPath = path.join(__dirname, 'data', 'galleries.json');
// const jsonGalleryData = fs.readFileSync(jsonGalleryPath, 'utf8');
// const galleries = JSON.parse(jsonGalleryData);

// const jsonPaintingPath = path.join(__dirname, 'data', 'paintings-nested.json');
// const jsonPaintingData = fs.readFileSync(jsonPaintingPath, 'utf8');
// const paintings = JSON.parse(jsonPaintingData);

//Function to join path, readFileSync, and then parse, a provided JSON file
function PathToJson(jsonFileName){
    let jsonPath = path.join(__dirname, 'data', jsonFileName);
    let jsonData = fs.readFileSync(jsonPath, 'utf8');
    let jsonName = JSON.parse(jsonData);
    return jsonName;
}

const artists = PathToJson("artists.json");
const galleries = PathToJson("galleries.json");
const paintings = PathToJson("paintings-nested.json");

const port = 8080;

app.listen(port, () => {
    console.log("Server running at port=" + port);
});

//API Functionality START --------------------

// /api/paintings
// Returns JSON for all paintings
app.get(`/api/paintings`, (req, resp) => {
    resp.json(paintings);
})


// /api/painting/id
// Returns JSON for the single painting whose id matches the provided id.


// /api/painting/gallery/id
// Returns JSON for the paintings whose gallery id matches the provided gallery id.


// /api/painting/artist/id
// Returns JSON for the paintings whose artist id matches the provided artist id.


// /api/painting/year/min/max
// Returns all paintings whose yearOfWork field is between the two supplied values.


// /api/painting/title/text
// Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive.


// /api/artists
// Returns JSON for all artists


// /api/artists/country
// Returns JSON for all artists from the specified country. This should be case insensitive.


// /api/artists/year/min/max/country
// Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive.


// /api/galleries
// Returns JSON for all galleries


// /api/galleries/country
// Returns JSON for all galleries from the specified country. This should be case insensitive.


