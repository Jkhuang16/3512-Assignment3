# COMP 3512 Assignment #3
<p>Jack Huang 201730589</p>
<p>Due Wed December 9th, 2026 at midnight</p>

## Overview
This assignment provides you with an opportunity to create an API in Node. The assignment APIs will
also allow you to make use of the different JavaScript array functions.

## Files
We have been provided with three data (JSON) files (one for artists, one for galleries, one for paintings).

## Built with
Node JS - JS Runtime
Express - Routing
Render - For Deployment 

## API Functionality
API Specified Route - Functionality

### Render Website - https://three512-assignment3.onrender.com
### Paintings

* `/api/paintings` — Returns JSON for all paintings
* `/api/painting/id` — Returns JSON for the single painting whose id matches the provided id.
* `/api/painting/gallery/id` — Returns JSON for the paintings whose gallery id matches the provided gallery id.
* `/api/painting/artist/id` — Returns JSON for the paintings whose artist id matches the provided artist id.
* `/api/painting/year/min/max` — Returns all paintings whose yearOfWork field is between the two supplied values.
* `/api/painting/title/text` — Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive.

### Artists

* `/api/artists` — Returns JSON for all artists
* `/api/artists/country` — Returns JSON for all artists from the specified country. This should be case insensitive.
* `/api/artists/year/min/max/country` — Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive.

### Galleries

* `/api/galleries` — Returns JSON for all galleries
* `/api/galleries/country` — Returns JSON for all galleries from the specified country. This should be case insensitive.

## Test Links

* [https://three512-assignment3.onrender.com/api/paintings](https://three512-assignment3.onrender.com/api/paintings)
* [https://three512-assignment3.onrender.com/api/painting/433](https://three512-assignment3.onrender.com/api/painting/433)
* [https://three512-assignment3.onrender.com/api/painting/sdfds](https://three512-assignment3.onrender.com/api/painting/sdfds)
* [https://three512-assignment3.onrender.com/api/painting/43374534856](https://three512-assignment3.onrender.com/api/painting/43374534856)
* [https://three512-assignment3.onrender.com/api/painting/gallery/7](https://three512-assignment3.onrender.com/api/painting/gallery/7)
* [https://three512-assignment3.onrender.com/api/painting/gallery/43374534856](https://three512-assignment3.onrender.com/api/painting/gallery/43374534856)
* [https://three512-assignment3.onrender.com/api/painting/artist/106](https://three512-assignment3.onrender.com/api/painting/artist/106)
* [https://three512-assignment3.onrender.com/api/painting/artist/43374534856](https://three512-assignment3.onrender.com/api/painting/artist/43374534856)
* [https://three512-assignment3.onrender.com/api/painting/year/1850/1900](https://three512-assignment3.onrender.com/api/painting/year/1850/1900)
* [https://three512-assignment3.onrender.com/api/painting/year/1900/1850](https://three512-assignment3.onrender.com/api/painting/year/1900/1850)
* [https://three512-assignment3.onrender.com/api/painting/year/2200/2400](https://three512-assignment3.onrender.com/api/painting/year/2200/2400)
* [https://three512-assignment3.onrender.com/api/painting/title/self](https://three512-assignment3.onrender.com/api/painting/title/self)
* [https://three512-assignment3.onrender.com/api/painting/title/dfjkghdfkgh](https://three512-assignment3.onrender.com/api/painting/title/dfjkghdfkgh)
* [https://three512-assignment3.onrender.com/api/artists](https://three512-assignment3.onrender.com/api/artists)
* [https://three512-assignment3.onrender.com/api/artists/Netherlands](https://three512-assignment3.onrender.com/api/artists/Netherlands)
* [https://three512-assignment3.onrender.com/api/artists/sdfjjsdf](https://three512-assignment3.onrender.com/api/artists/sdfjjsdf)
* [https://three512-assignment3.onrender.com/api/artists/year/France/1800/1900](https://three512-assignment3.onrender.com/api/artists/year/France/1800/1900)
* [https://three512-assignment3.onrender.com/api/artists/year/dsfdskj/1800/1900](https://three512-assignment3.onrender.com/api/artists/year/dsfdskj/1800/1900)
* [https://three512-assignment3.onrender.com/api/artists/year/France/1900/1700](https://three512-assignment3.onrender.com/api/artists/year/France/1900/1700)
* [https://three512-assignment3.onrender.com/api/galleries](https://three512-assignment3.onrender.com/api/galleries)
* [https://three512-assignment3.onrender.com/api/galleries/france](https://three512-assignment3.onrender.com/api/galleries/france)
* [https://three512-assignment3.onrender.com/api/galleries/kcvhvxchbkcj](https://three512-assignment3.onrender.com/api/galleries/kcvhvxchbkcj)
```[cite: 8, 13]
