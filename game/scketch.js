class Character {
  velocity = 10;
  size = 50;
  x = 0;
  y = 0;
  draw() {
    noStroke();
    fill("red");
    rect(this.x, this.y, this.size);
  }
  updateGravity() {
    this.y += this.velocity;
  }
}

let character = new Character();
let floorY = character.size * 10;
let characterFloorDistance;

function drawFloor(y) {
  fill("#777");
  rect(0, y, width, 10);
}

function setup() {
  createCanvas(1000, 700);
  character.draw();
  drawFloor(floorY);
}

function updateCharacter() {
  characterFloorDistance = dist(
    character.x,
    character.y,
    character.x,
    floorY - character.size
  );
  if (keyIsDown(RIGHT_ARROW)) {
    character.x += character.velocity;
  }
  if (keyIsDown(LEFT_ARROW)) {
    character.x -= character.velocity;
  }
  if (characterFloorDistance <= 0) {
    return;
  }
  character.updateGravity();
}

function keyPressed() {
  if (keyCode === UP_ARROW && characterFloorDistance === 0) {
    character.y -= character.size * 4;
  }
}

function draw() {
  updateCharacter();
  background(255, 255, 255);
  drawFloor(floorY);
  character.draw();
}
