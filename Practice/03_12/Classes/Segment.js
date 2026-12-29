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
      p1: intersectionOne,
      p2: intersectionTwo,
    };
    this.bidirectional = bidirectional;
    this.fixedTime = fixedTime;
  }
  setName(point1, point2) {
    this.name = point1 + "<->" + point2;
  }
  toggleBidirectional() {
    this.bidirectional = !this.bidirectional;
  }
  changeFixedTime(newTime) {
    this.fixedTime = newTime;
  }
  adjFixedTime(seconds) {
    this.fixedTime += seconds;
  }
}
export default Segment;
