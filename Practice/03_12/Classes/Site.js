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
  changeSiteId(newId) {
    this.siteId = newId;
  }
  changeBounds(xLen, yLen = xLen) {
    this.bounds.upperX = xLen;
    this.bounds.upperY = yLen;
  }
}
export default Site;
