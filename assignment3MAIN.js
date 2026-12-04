const express = require("express");
const app = express();

const provider = require('./scripts/data-provider.js');
const artists = provider.artists;
const galleries = provider.galleries;
const paintings = provider.paintings;

let port = process.env.PORT || 8888;

//Function to return error message in JSON format 
const jsonMessage = (msg) => {
    return { error: msg };
};

//API Functionality START ----------------------------------------------------------------------------------------------------

//PAINTINGS START------------------------------------------------------------------------------------------------

// /api/paintings
// Returns JSON for all paintings
app.get('/api/paintings', (req, resp) => {
    resp.json(paintings);
});


// /api/painting/id
// Returns JSON for the single painting whose id matches the provided id.
app.get('/api/painting/:id', (req, resp) => {
    const idToMatch = Number(req.params.id);
    const matchingPainting = paintings.find(eachPainting => eachPainting.paintingID == idToMatch);
    if (matchingPainting) {
        resp.json(matchingPainting)
    } else {
        resp.json(jsonMessage(` ${idToMatch} does not match any paintings!`));
    }
});

// /api/painting/gallery/id
// Returns JSON for the paintings whose gallery id matches the provided gallery id.
app.get('/api/painting/gallery/:id', (req, resp) => {
    const idToMatch = Number(req.params.id);
    const matchingGallery = paintings.filter(eachPainting => Number(eachPainting.gallery.galleryID) == idToMatch);
    if (matchingGallery.length > 0) {
        resp.json(matchingGallery);
    } else {
        resp.json(jsonMessage(` Gallery ID:${idToMatch} does not match any paintings!`))
    }
});

// /api/painting/artist/id
// Returns JSON for the paintings whose artist id matches the provided artist id.
app.get('/api/painting/artist/:id', (req, resp) => {
    const idToMatch = Number(req.params.id);
    const matchingPaintings = paintings.filter(eachPainting => eachPainting.artist.artistID == idToMatch);
    if (matchingPaintings.length > 0) {
        resp.json(matchingPaintings);
    } else {
        resp.json(jsonMessage(` Artist id ${idToMatch} does not match any paintings!`));
    }
});

// /api/painting/year/min/max
// Returns all paintings whose yearOfWork field is between the two supplied values.
app.get('/api/painting/year/:min/:max', (req, resp) => {
    let minValue = Number(req.params.min);
    let maxValue = Number(req.params.max);
    if (minValue > maxValue) {
        resp.json(jsonMessage(` Your min ${minValue} and max ${maxValue} are likely reversed and invalid.`));
        return;
    };
    const matchingPaintings = paintings.filter(eachPainting => eachPainting.yearOfWork <= maxValue && eachPainting.yearOfWork >= minValue);
    if (matchingPaintings.length > 0) {
        resp.json(matchingPaintings);
    } else {
        resp.json(jsonMessage(` No paintings exist between the years ${minValue} and ${maxValue}.`));
    }
});

// /api/painting/title/text
// Returns JSON for the paintings whose title contains (somewhere) the provided text. 
// This search should be case insensitive.
app.get('/api/painting/title/:text', (req, resp) => {
    const textToMatch = req.params.text.toLowerCase();
    const matchingPaintings = paintings.filter(eachPainting => eachPainting.title.toLowerCase().includes(textToMatch));
    if (matchingPaintings.length > 0) {
        resp.json(matchingPaintings)
    } else {
        resp.json(jsonMessage(` The title ${textToMatch} does not match any paintings!`));
    }
});

//ARTISTS START------------------------------------------------------------------------------------------------
// /api/artists
// Returns JSON for all artists
app.get('/api/artists', (req, resp) => {
    resp.json(artists);
});


// /api/artists/country
// Returns JSON for all artists from the specified country. This should be case insensitive.

app.get('/api/artists/:country', (req, resp) => {
    const countryToMatch = req.params.country.toLowerCase();
    const matchingArtists = artists.filter(eachArtist => eachArtist.Nationality.toLowerCase() == countryToMatch);
    if (matchingArtists.length > 0) {
        resp.json(matchingArtists);
    } else {
        resp.json(jsonMessage(`No artists in the list come from ${countryToMatch}.`));
    }
});

// /api/artists/year/country/min/max
// Changed order to /country/min/max to follow marking guideline instead of assignment guideline order
// Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive.

app.get('/api/artists/year/:country/:min/:max', (req, resp) => {
    const min = Number(req.params.min);
    const max = Number(req.params.max);
    const countryToMatch = req.params.country.toLowerCase();
    if (min > max) {
        resp.json(jsonMessage(`Your min year ${min} and max year ${max} is reversed. Please try again.`));
        return;
    }
    const matchingArtists = artists.filter(eachArtist =>
        eachArtist.Nationality.toLowerCase() == countryToMatch &&
        Number(eachArtist.YearOfBirth) >= min && Number(eachArtist.YearOfBirth) <= max);

    if (matchingArtists.length > 0) {
        resp.json(matchingArtists);
    } else {
        resp.json(jsonMessage(`No artists were found that are from ${countryToMatch} and lived between ${min} and ${max}.`));
    }
});

//GALLERIES START------------------------------------------------------------------------------------------------

// /api/galleries
// Returns JSON for all galleries

app.get('/api/galleries', (req, resp) => {
    resp.json(galleries);
});

// /api/galleries/country
// Returns JSON for all galleries from the specified country. This should be case insensitive.

app.get('/api/galleries/:country', (req, resp) => {
    const countryToMatch = req.params.country.toLowerCase();
    const matchingGalleries = galleries.filter(eachGallery => eachGallery.GalleryCountry.toLowerCase() == countryToMatch);
    if (matchingGalleries.length > 0) {
        resp.json(matchingGalleries);
    } else {
        resp.json(jsonMessage(`No galleries from the dataset is from ${countryToMatch}`));
    }
});


app.listen(port, () => {
    console.log("Server running at port=" + port);
});