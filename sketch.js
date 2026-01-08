let osc;
let isOn = false;
let handPose;
let video;
let hands = [];

function preload() {
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(640, 480);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  handPose.detectStart(video, gotHands);

  osc = new p5.Oscillator(190);
}

function draw() {
  image(video, 0, 0, width, height);

  if (hands.length > 0) {
    if (!isOn) {
      osc.start();
      isOn = true;
    }

    let finger = hands[0].index_finger_tip;
    let thumb = hands[0].thumb_tip;

    let centerX = (finger.x + thumb.x) / 2;
    let centerY = (finger.y + thumb.y) / 2;

    let pinch = dist(finger.x, finger.y, thumb.x, thumb.y);

    for (let i = 0; i < 15; i++) {
      let x = centerX + random(-pinch, pinch);
      let y = centerY + random(-pinch, pinch);
      let size = random(5, 15);

      drawStar(x, y, size, size * 2, 5);
    }

    let frecuencia = map(pinch, 0, 400, 100, 4400);
    osc.freq(frecuencia);
  } else {
    if (isOn) {
      osc.stop();
      isOn = false;
    }
  }
}

function drawStar(x, y, radius1, radius2, npoints) {
  let angle = TWO_PI / npoints;
  let halfAngle = angle / 2;

  push();
  translate(x, y);
  rotate(random(TWO_PI));
  fill(255, 105, 180, 120);
  noStroke();

  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    vertex(cos(a) * radius2, sin(a) * radius2);
    vertex(cos(a + halfAngle) * radius1, sin(a + halfAngle) * radius1);
  }
  endShape(CLOSE);
  pop();
}

function gotHands(results) {
  hands = results;
}
