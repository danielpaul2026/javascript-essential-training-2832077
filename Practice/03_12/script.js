/**
 * Practice: Making classes and objects
 *
 * - Find a type of object you have more than one of in your house (eg. clothing, writing tools, etc).
 * - Create a class describing this object type - its properties and methods.
 * - Create several objects using the class.
 * - Test the objecs by calling their properties and using their methods in the console.
 */

class Site {
  constructor(
    companyId = "PepsiCo",
    siteId,
    siteCity,
    siteState,
    originX = 0,
    originY = 0,
    upperX = 2500,
    upperY = 2500,
  ) {
    this.companyId = companyId;
    this.siteId = siteId;
    this.siteLoc = {
      city: siteCity,
      state: siteState,
    };
    this.bounds = {
      originX,
      originY,
      upperX,
      upperY,
    };
  }
}

class Intersection {
  constructor(id, name, xCoord, yCoord) {
    this.id = id;
    this.name = name;
    this.coords = {
      x: xCoord,
      y: yCoord,
    };
  }
}

class Segment {
  constructor(
    id,
    name,
    intersectionOne,
    intersectionTwo,
    bidirectional = true,
    fixedTime = 0,
  ) {
    this.id = id;
    this.name = name;
    this.points = {
      one: intersectionOne,
      two: intersectionTwo,
    };
    this.bidirectional = bidirectional;
    this.fixedTime = fixedTime;
  }
}

class Location extends Intersection {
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
}
