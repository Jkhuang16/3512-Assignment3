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
})

