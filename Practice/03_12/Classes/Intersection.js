class Intersection {
  constructor(id, name, xCoord, yCoord) {
    this.id = id;
    this.name = name;
    this.coords = {
      x: xCoord,
      y: yCoord,
    };
  }
  changeName(newName) {
    this.name = newName;
  }
  setCoords(x, y) {
    this.coords.x = x;
    this.coords.y = y;
  }
}
export default Intersection;
