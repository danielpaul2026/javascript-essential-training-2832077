/**
 * Practice: Building objects
 *
 * - Create JavaScript objects based on objects in your current environment.
 * - Give each object an identifiable name.
 * - Create properties to describe the objects and set their values.
 * - Find an object that has another object inside of it to create a nested object.
 * - Test your objects in the browser console by accessing the entire object and its specific properties.
 */
const desk = {
  color: "white",
  material: "wood",
  drawer: true,
  legs: 4,
  heightAdjable: true,
  dims: {
    width: 120,
    depth: 60,
    height: 75,
  },
};

console.log(desk);
console.log(desk.dims);
