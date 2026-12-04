/* Module for jsonMessage function that takes a message and returns as json error message */

// REFERENCE -  https://stackify.com/node-js-module-exports/
//Example module export code from above link that I followed
// function getUser() {
//     // Code here
// }

// function getUsers() {
//     // Code here
// }

// module.exports = {
//     getUser,
//     getUsers
// }
// This would output:

// { getUser: [Function: getUser], getUsers: [Function: getUsers] }


/* Module for jsonMessage function that takes a message and returns as json error message */

//Function to return error message in JSON format 
const jsonMessage = (msg) => {
    return { error: msg };
};

module.exports = {jsonMessage};
