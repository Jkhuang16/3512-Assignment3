/* Module for handling specific requests/routes for gallery data */

const provider = require('./data-provider.js');
const galleries = provider.galleries;

/* Module for jsonMessage function that takes a message and returns as json error message */
//honestly, this jsonMessage doesnt take that many lines of code... sideways efficiency at best
const {jsonMessage} = require('./jsonMessage.js');


// /api/galleries
// Returns JSON for all galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
}


// /api/galleries/country
// Returns JSON for all galleries from the specified country. This should be case insensitive.
const handleGalleriesSpecifedCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const countryToMatch = req.params.country.toLowerCase();
        const matchingGalleries = galleries.filter(eachGallery => eachGallery.GalleryCountry.toLowerCase() == countryToMatch);
        if (matchingGalleries.length > 0) {
            resp.json(matchingGalleries);
        } else {
            resp.json(jsonMessage(`No galleries from the dataset is from ${countryToMatch}`));
        }
    });
}

//exporting gallery route handlers
//2 total
module.exports = {
    handleAllGalleries,
    handleGalleriesSpecifedCountry
}