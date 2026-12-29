// Home page sketch: Spanish moss that sways away from the cursor.
const mossSceneChains = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("home-canvas");
  canvas.style("display", "block");

  setupMossScene(this);
}

function draw() {
  background(17);

  displayMossScene(this);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function setupMossScene(pg) {
  mossSceneChains.length = 0;
  const numBushes = 7;
  const chainsPerBush = 5;

  for (let b = 0; b < numBushes; b++) {
    const bushX = (b + 0.5) * (width / numBushes);
    for (let c = 0; c < chainsPerBush; c++) {
      const x = bushX + random(-25, 25);
      const len = random(80, 500);
      const chain = new MossChain(x, 0, len, 1.2, pg);
      const preGrowSteps = int(random(30, 400));
      for (let s = 0; s < preGrowSteps; s++) {
        chain.update([]);
        chain.grow(2);
      }
      mossSceneChains.push(chain);
    }
  }
}

function displayMossScene(pg) {
  pg.background(0);

  const repelX = getPoseX();
  const repelY = getPoseY();
  for (const chain of mossSceneChains) {
    chain.applyRepulsion(repelX, repelY, 200, 0.8);
    chain.update([]);
    chain.grow(0.5);
    chain.display(pg);
  }
}

function getPoseX() {
  return mouseX;
}

function getPoseY() {
  return mouseY;
}
