let particles = [];
let bgm; // audio
let bgmStarted = false;

function preload() {
  soundFormats('mp3', 'ogg');
  bgm = loadSound('assets/Free.mp3'); 
}

function setup() {
  createCanvas(400, 400);
  // spawn at least 100 gold sparkles
  for (let i = 0; i < 150; i++) {
    particles.push(new Particle(random(width), random(height)));
  }
}

function mousePressed() {
  if (!bgmStarted && bgm && !bgm.isPlaying()) {
    userStartAudio();
    bgm.setLoop(true);
    bgm.setVolume(0.6);
    bgm.loop();
    bgmStarted = true;
  }
}

function draw() {
  background(20);

  if (mouseIsPressed) {
    // burst of sparkles at mouse
    for (let i = 0; i < 10; i++) {
      particles.push(new Particle(mouseX + random(-6, 6), mouseY + random(-6, 6)));
    }
  }

  while (particles.length < 100) {
    particles.push(new Particle(random(width), random(height)));
  }

  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].display();
  }
}

class Particle {

  constructor(tx, ty){
    this.pos = createVector(tx, ty);
    this.vel = p5.Vector.random2D().mult(random(0.1, 1.5));
    this.baseSize = random(2, 4);
    this.phase = random(TWO_PI);
    this.col = color(255, 200, 60); // gold-ish
  }

  display() {
    noStroke();
    let a = map(sin(this.phase), -1, 1, 120, 255);
    let s = this.baseSize + sin(this.phase * 2) * this.baseSize * 0.5;
    fill(red(this.col), green(this.col), blue(this.col), a);
    ellipse(this.pos.x, this.pos.y, s);
  }

  update() {
    this.pos.add(this.vel);
    this.phase += 0.08;

    // wrap around edges so they stay on screen
    if (this.pos.x < -10) this.pos.x = width + 10;
    if (this.pos.x > width + 10) this.pos.x = -10;
    if (this.pos.y < -10) this.pos.y = height + 10;
    if (this.pos.y > height + 10) this.pos.y = -10;
  }

}
