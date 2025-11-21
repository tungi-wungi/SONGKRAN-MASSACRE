let bulletImg;
let playerImg;
let enemyImg;
let backgroundImg;
let titleImg
let playImg
let howtoImg
let playpressImg
let howtopressImg
let tutorialImg
let mapImg
let loseImg
let soakedImg
let restartImg
let restartpressImg


function preload() {
  bulletImg = loadImage("bullet.png"); 
  playerImg = loadImage("player.png"); 
  enemyImg = loadImage("enemy.png"); 
  backgroundImg = loadImage("background.png")
  titleImg = loadImage("title.png")
  playImg = loadImage("play.png")
  howtoImg = loadImage("howto.png")
  playpressImg = loadImage("playpress.png")
  howtopressImg = loadImage("howtopress.png")
  tutorialImg = loadImage("tutorial.png")
  mapImg = loadImage("map.png")
  loseImg = loadImage("loser.png")
  soakedImg = loadImage("soaked.png")
  restartImg = loadImage("restart.png")
  restartpressImg = loadImage("restartpress.png")
}


function setup() {
  createCanvas(600, 600);
  frameRate(60)
  me = new player()
  textFont('Courier New');
  textStyle(BOLD);
  
}

let bullets = [];
let evilbullets =[];
let enemies = [];
let Gamestate = "menu";
let movespeed = 3;
let inbuy = false;
let ammo = 10;
let reloading = false;
let bulletsize = 10;
let maxammo = 10;
let pulse = 1;
let pulseS = 1;
let play = 0;
let howto = 0;
let lose = 0;
let tutorial = 0;
let score = 0;
let difficulty = 0;
let spawnrate
let spawnbank = 0.6;
let horde = 1;
let hordemax = 4;

function draw() {
  if(Gamestate === "menu") DrawMenu();
  if(Gamestate === "main") DrawMain();
  if(Gamestate === "lose") DrawLose();
}
//different states
function DrawMenu(){
  if(tutorial == 0){
  image(backgroundImg,0,0,width,height)
  push()
  imageMode(CENTER)
  image(titleImg,300,300,width*pulse,height*pulse)
  pulse = 1+0.05*sin(frameCount * 0.05)
  pulseS = 1-0.01*sin(frameCount * 0.05)
  if(play == 1){
    image(playpressImg,300,300,width*pulseS,height*pulseS)
  }
  else{
  image(playImg,300,300,width*pulseS,height*pulseS)
  }
  if(howto == 1){
  image(howtopressImg,300,300,width*pulseS,height*pulseS)
  }
  else{
  pulseS = 1-0.01*sin(frameCount * 0.05)
  image(howtoImg,300,300,width*pulseS,height*pulseS)
  }
  pop()
  
play = 0;
howto = 0;

// top button
if (mouseX > 50 && mouseX < 200 &&
    mouseY > 290 && mouseY < 360) {
  play = 1;
}

// bottom button (only checked if the first is not active)
else if (mouseX > 50 && mouseX < 324 &&
         mouseY > 374 && mouseY < 440) {
  howto = 1;
}
  }
else{
push()
imageMode(CENTER)
image(backgroundImg,300,300,width,height)
noStroke();
pulseS = 1-0.01*sin(frameCount * 0.05)
fill(0, 0, 0, 150); // R, G, B, Alpha (0–255) → 127 = ~50% opacity
rect(0, 0, width, height);
image(tutorialImg,300,300,width*pulseS,height*pulseS)
pop()
}
  
  
}

function DrawMain(){
//debug
difficulty++
spawnrate = 0.35+0.1*0.03*(difficulty/60)
hordemax = 4+0.1*(difficulty/60)
spawnbank = spawnbank +(spawnrate/60)
if(spawnbank>= horde){
  for(let i=0;i<horde;i++){
  enemies.push(new enemy());
  }
  spawnbank = spawnbank - horde
  horde = floor(random(1,hordemax))
}

console.log("spawnrate =", spawnbank);
//update everything 
  image(mapImg,0,0,width,height)
    for (let i = bullets.length - 1; i >= 0; i--) {
      let b = bullets[i];
      b.move();
      b.show();
      b.checkCollision();

      if (b.dead) {
        bullets.splice(i, 1);
      }
    }
     for (let i = enemies.length - 1; i >= 0; i--) {
      let e = enemies[i];
      e.move();
      e.show();

      if (e.dead) {
        enemies.splice(i, 1);
        score = score + 10
      }
    }
    me.show()
    me.update()
    if (keyIsDown(65) === true) {
    me.A()
  }
    if (keyIsDown(83) === true) {
    me.S()
  }
    if (keyIsDown(68) === true) {
    me.D()
  }
    if (keyIsDown(87) === true) {
    me.W()
  }
if(me.hp <= 0){
  Gamestate = "lose"
}
//displaying
  hud()
}

function DrawLose(){
  image(loseImg,0,0,width,height)
  push()
  imageMode(CENTER)
  image(soakedImg,300,300,width*pulse,height*pulse)
  noStroke();
  pulse = 1+0.05*sin(frameCount * 0.05)
  pulseS = 1-0.01*sin(frameCount * 0.05)
  fill(226,42,70); // R, G, B, Alpha (0–255) → 127 = ~50% opacity
  textSize(30)
  text("score:"+score,250,320)
  if(lose == 0){
  image(restartImg,300,300,width*pulseS,height*pulseS)
  }
  else{
  image(restartpressImg,300,300,width*pulseS,height*pulseS)
  }
  pop()
  
  lose = 0
  if (mouseX > 180 && mouseX < 420 &&
    mouseY > 420 && mouseY < 485) {
  lose = 1;
}
}
  



class bullet {
  
  
  constructor(x, y, deg, side) {
    this.x = x;
    this.y = y;
    this.d = deg
    this.side = side;
    if(this.side == 1){
      this.bulletspeed = 10
    }
    else{
      this.bulletspeed = 6.5
    }
    
  }

  move() { 
    this.x += cos(this.d) * this.bulletspeed;
    this.y += sin(this.d) * this.bulletspeed;
    if (this.x < -20 || this.x > width+20 || this.y < -20 || this.y >     height+20) {
      this.delete();
    }
  }

  show() { 
    push();
    translate(this.x, this.y);
    rotate(this.d);        
    imageMode(CENTER);     // so the sprite is centered on the bullet
    image(bulletImg, 0, 0, bulletsize*2, bulletsize*2);  // size it however you want
    pop();
  }
  delete() {
    this.dead = true;
  }
  
  checkCollision() {

  if (this.side === 1) {  // player bullet → hit enemies

    for (let i = enemies.length - 1; i >= 0; i--) {
      let e = enemies[i];

      if (this.hits(e)) {
        e.health--;
        if (e.health <= 0) {
          e.delete();     // mark enemy for removal
        }
        this.delete();     // bullet dies on hit
        break;
      }
    }
  }

  else if (this.side === 2) { // enemy bullet → hit player

    if (this.hits(me)) {
      me.hp -= 1;
      this.delete();
    }
  }
}

  
hits(e) {
  return dist(this.x, this.y, e.x, e.y) < (e.size/2 + bulletsize/2);
}
}


class player{
  constructor(){
    this.hp = 5
    this.x = 100
    this.y = 100
    this.size = 40
  }
  D(){
    if(this.x<600){
      this.x = this.x+movespeed
    }
  }
  A(){
    if(this.x>0){
      this.x = this.x-movespeed
    }
  }
  W(){
    if(this.y>0){
      this.y = this.y-movespeed
    }
  }
  S(){
    if(this.y<600){
      this.y = this.y+movespeed    
    }
  }
  
  show(){
    let angle = atan2(mouseY - this.y, mouseX - this.x);
    push();
    translate(this.x , this.y );
    rotate(angle + HALF_PI);  
    imageMode(CENTER);
    image(playerImg, 0, 0, 50, 50);
    pop();
  }
  update(){
      if(this.y<150&&this.x<150){
      inbuy = true
    }
    else{
      inbuy = false
    }
  }

shoot() {
  if (ammo > 0 && !reloading) {

    // angle from player to mouse
    let angle = atan2(mouseY - this.y, mouseX - this.x);

    // spawn NEW bullet
    bullets.push(new bullet(this.x, this.y, angle,1));

    ammo--;
  }
}

}

class enemy{
  constructor(){
      const side = floor(random(2));
    if (side === 0) { // bottom
      this.x = random(width);
      this.y = height + 30;
    } else {          // right
      this.x = width + 30;
      this.y = random(height);
    }
    this.speed = random(2,4)
    this.health = 1;
    this.size = 50;
    this.gox = random(300,500);
    this.goy = random(300,500);
    this.state = 0;
    this.wtimer = 0;
    this.wtime = 0;
    this.shootTimer = 0;
    this.shootCooldown = 110;
    //state 0 = no state, 1 = random movement, 2 = target locked on
    }
  move(){
    if(this.state == 0){
      if(this.wtimer >= this.wtime){
        this.wtimer = 0
        this.wtime = random(80,230)
        this.gox = constrain(this.gox + random(-150, 50), 0, 600);
        this.goy = constrain(this.goy + random(-150, 50), 0, 600);
        this.state = 1
        this.look = 0;
        this.preferRange = random(80, 150);  
        this.strength = random(0.03, 0.08);  
      }
      else{
        this.wtimer++
      }
      let d = dist(this.x,this.y,me.x,me.y)
      if(d<250){
        this.state = 3;
      }
    }
    
    else if(this.state == 1){
      let angle = atan2(this.goy - this.y, this.gox - this.x);
      this.look = angle
      this.x += cos(angle) * this.speed;
      this.y += sin(angle) * this.speed;
      if (dist(this.x, this.y, this.gox, this.goy) < 5 && this.state == 1) {
        this.state = 0;
      }
      let d = dist(this.x,this.y,me.x,me.y)
      if(d<250){
        this.state = 3;
      }
    }
    
  else if(this.state == 2){
    let d = dist(this.x,this.y,me.x,me.y)
    let angle = atan2(me.y - this.y,me.x- this.x);
    let moveangle = atan2(this.goy - this.y, this.gox - this.x);
    this.look = angle
    this.tryShoot()
    this.x += cos(moveangle) * this.speed;
    this.y += sin(moveangle) * this.speed;
    // --- keep inside canvas ---
    this.x = constrain(this.x, 0, width);
    this.y = constrain(this.y, 0, height);
    if (dist(this.x, this.y, this.gox, this.goy) < 5) {
        this.state = 3;
    }
  }
  else if(this.state == 3){
    if(this.wtimer>=this.wtime){
      this.gox = constrain(me.x + random (-200,200),0,600)
      this.goy = constrain(me.y +random(-200,200),0,600)
      this.wtimer = 0;
      this.wtime = random(30,150);
    }
    else{
      this.wtimer++
      this.tryShoot()
      let angle = atan2(me.y - this.y,me.x- this.x);
      this.look = angle
      if(this.wtimer>this.wtime){
        this.state = 2;
      }
    }
  }
  }
  
  tryShoot() {
  if (this.shootTimer <= 0) {
    this.shoot();           // fire a bullet
    this.shootTimer = this.shootCooldown;
  } else {
    this.shootTimer--;
  }
}
  
  shoot(){
    // angle from player to mouse
    let angle = atan2(me.y - this.y, me.x - this.x);
    let spread = random(-radians(8),radians(8))
    let finalangle = angle+spread
    // spawn NEW bullet
    bullets.push(new bullet(this.x, this.y, finalangle,2));
  }
  
  delete() {
  this.dead = true;
}
   
  show(){
    push();
    translate(this.x , this.y );
    rotate(this.look + HALF_PI);  
    imageMode(CENTER);
    image(enemyImg, 0, 0, 50, 50);
    pop();
  }
}

function mouseClicked() {
  if(Gamestate == "main"){ 
    me.shoot()
    score--
    if(ammo == 0 && inbuy){
      reload()
  }}

  
  if(Gamestate == "menu" && tutorial == 0){
    if(play == 1){
      Gamestate = "main"
    }
    if(howto == 1){
    tutorial = 1
    }
    
  }
  if(Gamestate == "lose" ){
    if(lose == 1){
      reset()
      Gamestate = "menu"
    }
  }
  
}

function keyPressed() {
  if (key === 'r') {
    if(inbuy){
    reload()
    }
  }
  if (key === 'x') {
      tutorial = 0;
  }
}

function reload() {
  if (!reloading && ammo < maxammo) {
    reloading = true;
    setTimeout(() => {
      ammo = maxammo;
      reloading = false;
    }, 2000); // 2 seconds
  }
}

function hud(){
  push()
  fill(226,42,70);
  textSize(30)
  text("ammo:"+ammo,20,30)
  text("hp:"+me.hp,20,60)
  if(reloading){
    text("reloading...",280,300)
  pop()
  }
}

function reset(){
  difficulty = 0
  score = 0;
  spawnbank = 0.6;
  horde = 1;
  hordemax = 4;
  me.hp = 5;
  me.x =100;
  me.y =100;
  enemies.length = 0;
  bullets.length = 0;
  ammo = 10;
}
