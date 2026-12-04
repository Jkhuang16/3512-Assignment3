/* Module for handling specific requests/routes for paintings data */

const provider = require('./data-provider.js');
const paintings = provider.paintings;

/* Module for jsonMessage function that takes a message and returns as json error message */
const {jsonMessage} = require('./jsonMessage.js');


// /api/paintings
// Returns JSON for all paintings
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
}


// /api/painting/id
// Returns JSON for the single painting whose id matches the provided id.
const handleSinglePaintingId = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const idToMatch = Number(req.params.id);
        const matchingPainting = paintings.find(eachPainting => eachPainting.paintingID == idToMatch);
        if (matchingPainting) {
            resp.json(matchingPainting)
        } else {
            resp.json(jsonMessage(` ${idToMatch} does not match any paintings!`));
        }
    });
}


// /api/painting/gallery/id
// Returns JSON for the paintings whose gallery id matches the provided gallery id.
const handlePaintingAndGalleryId = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const idToMatch = Number(req.params.id);
        const matchingGallery = paintings.filter(eachPainting => Number(eachPainting.gallery.galleryID) == idToMatch);
        if (matchingGallery.length > 0) {
            resp.json(matchingGallery);
        } else {
            resp.json(jsonMessage(` Gallery ID:${idToMatch} does not match any paintings!`))
        }
    });
}


// /api/painting/artist/id
// Returns JSON for the paintings whose artist id matches the provided artist id.
const handlePaintingArtistId = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const idToMatch = Number(req.params.id);
        const matchingPaintings = paintings.filter(eachPainting => eachPainting.artist.artistID == idToMatch);
        if (matchingPaintings.length > 0) {
            resp.json(matchingPaintings);
        } else {
            resp.json(jsonMessage(` Artist id ${idToMatch} does not match any paintings!`));
        }
    });
}


// /api/painting/year/min/max
// Returns all paintings whose yearOfWork field is between the two supplied values.
const handlePaintingYearOfWork = (app) => {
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
}

// /api/painting/title/text
// Returns JSON for the paintings whose title contains (somewhere) the provided text. 
// This search should be case insensitive.
const handlePaintingTitleContains = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const textToMatch = req.params.text.toLowerCase();
        const matchingPaintings = paintings.filter(eachPainting => eachPainting.title.toLowerCase().includes(textToMatch));
        if (matchingPaintings.length > 0) {
            resp.json(matchingPaintings)
        } else {
            resp.json(jsonMessage(` The title ${textToMatch} does not match any paintings!`));
        }
    });
}

//exporting painting route handlers
//6 total
module.exports = {
    handleAllPaintings,
    handleSinglePaintingId,  
    handlePaintingAndGalleryId,
    handlePaintingArtistId,
    handlePaintingYearOfWork,
    handlePaintingTitleContains
}