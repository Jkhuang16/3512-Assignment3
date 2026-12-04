/* Module for handling specific requests/routes for artist data */

const provider = require('./data-provider.js');
const artists = provider.artists;

/* Module for jsonMessage function that takes a message and returns as json error message */
const {jsonMessage} = require('./jsonMessage.js');

//ARTISTS START------------------------------------------------------------------------------------------------

// /api/artists
// Returns JSON for all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
}


// /api/artists/country
// Returns JSON for all artists from the specified country. This should be case insensitive.
const handleArtistSpecifiedCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const countryToMatch = req.params.country.toLowerCase();
        const matchingArtists = artists.filter(eachArtist => eachArtist.Nationality.toLowerCase() == countryToMatch);
        if (matchingArtists.length > 0) {
            resp.json(matchingArtists);
        } else {
            resp.json(jsonMessage(`No artists in the list come from ${countryToMatch}.`));
        }
    });
}


// /api/artists/year/country/min/max
// Changed order to /country/min/max to follow marking guideline instead of assignment guideline order
// Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive.

const handleArtistCountryAndYears = (app) => {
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

}

//exporting artist route handlers
//3 total
module.exports = {
    handleAllArtists,
    handleArtistSpecifiedCountry,
    handleArtistCountryAndYears
};