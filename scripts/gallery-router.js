/* Module for handling specific requests/routes for gallery data */
const provider = require('data-provider.js');
const galleries = provider.data;

// /api/artists
// Returns JSON for all artists
app.get('/api/galleries', (req, resp) => {
    resp.json(galleries);
});

