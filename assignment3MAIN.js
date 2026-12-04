/* Main JS file that runs all the API Functionalites*/

const express = require("express");
const app = express();

//port set to 8888 because localhost:8080 wouln't work because I had lab13 running as localhost:8080 already... (spent too lond debugging that)
//https://render.com/docs/web-services
let port = process.env.PORT || 8888;

//API Functionality START ----------------------------------------------------------------------------------------------------

//PAINTINGS START------------------------------------------------------------------------------------------------
const paintingRouter = require('./scripts/painting-router.js');
    // Returns JSON for all paintings
    paintingRouter.handleAllPaintings(app);
    // Returns JSON for the single painting whose id matches the provided id.
    paintingRouter.handleSinglePaintingId(app);
    // Returns JSON for the paintings whose gallery id matches the provided gallery id.
    paintingRouter.handlePaintingAndGalleryId(app);
    // Returns JSON for the paintings whose artist id matches the provided artist id.
    paintingRouter.handlePaintingArtistId(app);
    // Returns all paintings whose yearOfWork field is between the two supplied values.
    paintingRouter.handlePaintingYearOfWork(app);
    // Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive.
    paintingRouter.handlePaintingTitleContains(app);

//ARTISTS START------------------------------------------------------------------------------------------------
const artistRouter = require('./scripts/artist-router.js');
    // Returns JSON for all artists
    artistRouter.handleAllArtists(app);
    // Returns JSON for all artists from the specified country. This should be case insensitive.
    artistRouter.handleArtistSpecifiedCountry(app);
    // Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive.
    artistRouter.handleArtistCountryAndYears(app);

//GALLERIES START------------------------------------------------------------------------------------------------
const galleryRouter = require('./scripts/gallery-router.js');
    // Returns JSON for all galleries
    galleryRouter.handleAllGalleries(app);
    // Returns JSON for all galleries from the specified country. This should be case insensitive.
    galleryRouter.handleGalleriesSpecifedCountry(app);



// Use express to listen to port
app.listen(port, () => {
    console.log("Server running at port=" + port);
});