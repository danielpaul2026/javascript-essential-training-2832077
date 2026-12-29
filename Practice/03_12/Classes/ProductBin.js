/**
 * Practice: Making classes and objects
 *
 * - Find a type of object you have more than one of in your house (eg. clothing, writing tools, etc).
 * - Create a class describing this object type - its properties and methods.
 * - Create several objects using the class.
 * - Test the objecs by calling their properties and using their methods in the console.
 */

import Intersection from "./Intersection.js";

class ProductBin extends Intersection {
  constructor(
    id,
    name,
    xCoord,
    yCoord,
    segment,
    offset = 48,
    direction,
    width = 50,
    depth = 50,
  ) {
    super(id, name, xCoord, yCoord);
    this.segment = segment;
    this.offset = offset;
    this.direction = direction;
    this.dims = {
      w: width,
      d: depth,
    };
  }
  changeOffset(newOffset) {
    this.offset = newOffset;
  }
  adjOffset(inchs) {
    this.offset += inchs;
  }
  changeDirection(newDir) {
    this.direction = newDir;
  }
  changeDims(w, d = w) {
    this.dims.w = w;
    this.dims.d = d;
  }
}
export default ProductBin;
