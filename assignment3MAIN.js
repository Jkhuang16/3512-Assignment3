/* Main JS file that runs all the API Functionalites*/

const express = require("express");
const app = express();

//port set to 8888 because localhost:8080 wouln't work because I had lab13 running as localhost:8080 already... (spent too lond debugging that)
//https://render.com/docs/web-services
let port = process.env.PORT || 8888;

//API Functionality START ----------------------------------------------------------------------------------------------------

//PAINTINGS START------------------------------------------------------------------------------------------------
const paintingRouter = require('./scripts/painting-router.js');
paintingRouter.handleAllPaintings(app);
paintingRouter.handleSinglePaintingId(app);
paintingRouter.handlePaintingAndGalleryId(app);
paintingRouter.handlePaintingArtistId(app);
paintingRouter.handlePaintingYearOfWork(app);
paintingRouter.handlePaintingTitleContains(app);

//ARTISTS START------------------------------------------------------------------------------------------------
const artistRouter = require('./scripts/artist-router.js');
artistRouter.handleAllArtists(app);
artistRouter.handleArtistSpecifiedCountry(app);
artistRouter.handleArtistCountryAndYears(app);


//GALLERIES START------------------------------------------------------------------------------------------------
const galleryRouter = require('./scripts/gallery-router.js');
galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleriesSpecifedCountry(app);


// Use express to listen to port
app.listen(port, () => {
    console.log("Server running at port=" + port);
});