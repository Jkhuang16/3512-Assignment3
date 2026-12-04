/* Module for handling specific requests/routes for artist data */
const provider = require('data-provider.js');
const artists = provider.data;

// /api/artists
// Returns JSON for all artists
app.get('/api/artists', (req, resp) => {
    resp.json(artists);
});


// /api/artists/country
// Returns JSON for all artists from the specified country. This should be case insensitive.


// /api/artists/year/min/max/country
// Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive.
// return all the stocks when a root request arrives

const handleAllStocks = (artists, app) => {
};
// return just the requested stock
const handleSingleSymbol = (artists, app) => {
};
// return all the stocks whose name contains the supplied text
const handleNameSearch = (artists, app) => {
};
module.exports = {
    handleAllStocks,
    handleSingleSymbol,
    handleNameSearch
};