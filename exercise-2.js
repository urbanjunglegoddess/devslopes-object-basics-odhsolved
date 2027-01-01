/* 
Module Two Exercise: Object Methods
Start with exercise-2.md if you haven't read it! 
*/

//  DO NOT EDIT THE BELOW OBJECT // 

const papaJohns = {
  name: "Papa John's",
  slogan: "Better Ingredients. Better Pizza. Papa John's.",
  cuisines: ["italian", "american", "pizza"],
  pizzaToppings: {
    pepperoni: 2,
    peppers: 0.6,
    extraCheese: 1.5,
    olives: 0.5,
    bacon: 3,
    extraSauce: 1,
  },
  numberOfStars: 3.5,
  favorited: false,
  address: "555 Main Street",
  zipcode: 11234,
  acceptsReservations: false,
};

// DO NOT EDIT THE ABOVE OBJECT // 

// YOUR WORK GOES HERE // 

//Look over the provided `restaurant` object. Identify its keys and verify which data type is stored for each value.

// Find the data type of each key in the `papaJohns`
for (let key in papaJohns) {
    console.log(`This is the key:${key} and this is the key type: ${typeof key}`);
}
 // Find the data type of each value in the `papaJohns`
for (let key in papaJohns) {
    console.log(`${key}: ${typeof Object.values(papaJohns)}`);
}

//`grabCategories`, that accepts an object and returns an array of all the keys it contains.ß
function grabCategories(obj) {
  return Object.keys(obj);
}
