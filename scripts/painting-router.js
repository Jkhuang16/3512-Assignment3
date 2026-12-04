/* Module for handling specific requests/routes for paintings data */
const provider = require('data-provider.js');
const paintings = provider.data;

// /api/artists
// Returns JSON for all artists
app.get('/api/painting', (req, resp) => {
    resp.json(paintings);
});

