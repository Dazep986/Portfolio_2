//////////////////////////////////////////////////////////// INDEX ///////////////////////////////////////////////////////
/*

 # VARIABLES 
 # MAIN LOOP
 # MOUSE EVENTS
 # CLASSES
 # STORE
 # INVENTORY
 # BUY OBJECTS
 # TOOLS
 # MODALS AND INTERFACE
 # SAVE AND LOAD MODE
 # UTILITIES

*/ /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//param

var plants = []; //all plants in array

var minBranchLength = 15;

var angles = [];

let leafDefinition = 50;

let frameElapsedTime = 0;
let animationFrameElapsedTime = 0;
let targetUpdateRate = 20; ///by second
let targetAnimationRate = 60; ///by second

let fusionPos1;
let fusionPos2;
let fusionSlot1 = null;
let fusionSlot2 = null;

let timeBeforeLoadMode = 300000; //30 sec absent sur la page avant d'entrer en loadMode
let loadmode = false;
let loadParam = null;

const nodeOnClickSelectionDistance = 0.1;

let removePlantPosition;
let removeSlot = null;

//fonctionnement

let toDrag = null;
let showStore = false;
let showInventoryToggle = false;

let toUse = null;
let showExitButtonForUseItem = false;
let usingTool = false;

let backDraw = null;

//fusion
let isFusionning = false;

//ui

// Get the modal
var shopModal = document.getElementById("seedShop");
var inventoryModal = document.getElementById("inventory");
//money
var moneyCount = document.getElementById("moneyCount");
// Get the <span> element that closes the modal
var closeStore = document.getElementById("closeShop");
var closeInventory = document.getElementById("closeInventory");
var stopUseItemButton = document.getElementById("stopUseItem");
//plantEmplacement
var UiBoxSize = 60;

//couleurs

const pastelColors = [
  "#F8C8C8", // Rouge pastel clair
  "#F9E0D9", // Rose saumon très doux
  "#FAD9C3", // Pêche pastel
  "#FBE9A1", // Jaune pastel doux
  "#F6F7B6", // Jaune citron clair
  "#DFF5D8", // Vert menthe clair
  "#CDE7D8", // Vert d'eau doux
  "#B7E0C4", // Vert pastel tendre
  "#AEE5B1", // Vert pistache clair
  "#FFE1D6", // Corail pastel
];

const trunkColors = [
  "#D9C2B2", // Beige bois clair
  "#C8B5A3", // Brun sable doux
  "#BDA18B", // Brun taupe clair
  "#A68B78", // Brun cendré
  "#8F7764", // Marron doux
  "#7C5F50", // Brun chocolat clair
  "#6D5043", // Brun terre naturelle
  "#5F4639", // Brun noyer foncé
  "#4D3B2F", // Brun écorce sombre
  "#3E3228", // Brun cacao foncé
];

let sprites = {};

//infos

let money = 20;
let inventory = [];

/////////////////////////////////////////////////////////////////////////////////// MAIN LOOP /////////////////////////////////////////////////////////////////////////////////////////

function setup() {
  createCanvas(windowWidth, windowHeight, { alpha: true });
  frameRate(60);

  //plants.push(new Plant( new pot(random(windowWidth/100*10, windowWidth-windowWidth/100*10), height, 40, 40 )));

  for (var i = 0; i < PI * 2; i += 0.05) {
    angles.unshift(sin(i) * 0.02);
  }

  frameElapsedTime = Date.now();
  animationFrameElapsedTime = Date.now();

  fusionPos1 = { x: (width / 20) * 9 - 25, y: height / 1.5 - 25 };
  fusionPos2 = { x: width - (width / 20) * 9 - 25, y: height / 1.5 - 25 };
  removePlantPosition = { x: width - 50, y: 50 };

  sprites = {
    secator: loadImage("./assets/sprites/secator.png"),
  };

  backDraw = createGraphics(width, height, { alpha: true });
}

function draw() {
  clear();
  backDraw.fill(255, 255, 0);
  image(backDraw, 0, 0, windowWidth, windowHeight);
  backDraw.clear();

  let fixedupdate = Math.round(
    (Date.now() - frameElapsedTime) / (1000 / targetUpdateRate),
  );
  let fixedanimation = Math.round(
    (Date.now() - animationFrameElapsedTime) / (1000 / targetAnimationRate),
  );

  fill(255);
  text(fixedupdate, 10, 10);
  text(frameRate(), 10, 30);

  /*if( fixedupdate > timeBeforeLoadMode && !loadmode ){
    loadmode = true;
    alert("Enter load mode");
  }
  if( loadmode ){
    useLoadMode(fixedupdate);
    return;
  }*/

  //mettre a jour la fusion (deprecated)
  //updateFusion();

  //mettre à jour le comportement des plantes
  for (let i = 0; i < fixedupdate; i++) {
    for (let y = 0; y < plants.length; y++) {
      let plant = plants[y];
      plant.update(1);
      money += 0.01;
    }
    moneyCount.innerHTML = Math.round(money * 100) / 100;
  }

  //Animer le vent dans les plantes et la physique
  for (let i = 0; i < fixedanimation; i++) {
    for (let y = 0; y < plants.length; y++) {
      let plant = plants[y];
      plant.animate();
      //physics
      if (
        plant.pot.pos.y < height &&
        toDrag != plant &&
        fusionSlot1 != plant &&
        fusionSlot2 != plant
      ) {
        plant.pos.y += 2;
        plant.pot.pos.y += 2;
      }
      if (plant.pot.pos.y > height) {
        plant.pos.y = height - plant.pot.size.y;
        plant.pot.pos.y = height;
      }
      if (plant.pot.pos.x > width) {
        plant.pos.x = width - plant.pot.size.x / 2;
        plant.pot.pos.x = width - plant.pot.size.x / 2;
      }
      if (plant.pot.pos.x < 0) {
        plant.pos.x = 0;
        plant.pot.pos.x = plant.pot.size.x / 2;
      }
    }
  }

  //dessiner les plantes
  for (let y = 0; y < plants.length; y++) {
    let plant = plants[y];
    plant.draw();
  }

  //gerer les items et les outils
  tools();

  //s'assurer que les plantes puisse executer leur pousse même si celle-ci pousse lentement
  if (fixedupdate > 0) {
    frameElapsedTime = Date.now();
  }
  if (fixedanimation > 0) {
    animationFrameElapsedTime = Date.now();
  }
}

///////////////////////////////////////////////////////////////////////////////////////// MOUSE EVENTS ///////////////////////////////////////////////////////////////////////////////////

function mousePressed() {
  if (!showStore) {
    for (let y = 0; y < plants.length; y++) {
      let plant = plants[y];
      if (
        mouseX >= plant.pot.pos.x - plant.pot.size.x / 2 &&
        mouseX <= plant.pot.pos.x + plant.pot.size.x / 2 &&
        mouseY >= plant.pot.pos.y - plant.pot.size.y &&
        mouseY <= plant.pot.pos.y
      ) {
        toDrag = plant;
        //si on enleve la plante du slot
        if (toUse != null && toUse.name == "Seed Fusion") {
          if (plant == fusionSlot1) {
            fusionSlot1 = null;
          }
          if (plant == fusionSlot2) {
            fusionSlot2 = null;
          }
        }
      }
    }
  }
}

function mouseDragged() {
  if (toUse != null && toUse.name == "Seed Fusion" && toDrag !== null) {
    if (
      mouseX > fusionPos1.x - UiBoxSize / 2 &&
      mouseX < fusionPos1.x + UiBoxSize / 2 &&
      mouseY > fusionPos1.y - UiBoxSize / 2 &&
      mouseY < fusionPos1.y + UiBoxSize / 2
    ) {
      toDrag.pos.x = fusionPos1.x;
      toDrag.pot.pos.x = fusionPos1.x;

      toDrag.pos.y = fusionPos1.y + UiBoxSize / 2 - toDrag.pot.size.y;
      toDrag.pot.pos.y = fusionPos1.y + UiBoxSize / 2;
    } else if (
      mouseX > fusionPos2.x - UiBoxSize / 2 &&
      mouseX < fusionPos2.x + UiBoxSize / 2 &&
      mouseY > fusionPos2.y - UiBoxSize / 2 &&
      mouseY < fusionPos2.y + UiBoxSize / 2
    ) {
      toDrag.pos.x = fusionPos2.x;
      toDrag.pot.pos.x = fusionPos2.x;

      toDrag.pos.y = fusionPos2.y + UiBoxSize / 2 - toDrag.pot.size.y;
      toDrag.pot.pos.y = fusionPos2.y + UiBoxSize / 2;
    } else {
      toDrag.pos.x = mouseX;
      toDrag.pot.pos.x = mouseX;

      toDrag.pos.y = mouseY - toDrag.pot.size.y;
      toDrag.pot.pos.y = mouseY;
    }
  } else if (toDrag !== null) {
    toDrag.pos.x = mouseX;
    toDrag.pot.pos.x = mouseX;

    toDrag.pos.y = mouseY - toDrag.pot.size.y;
    toDrag.pot.pos.y = mouseY;

    if (
      mouseX > removePlantPosition.x - UiBoxSize / 2 &&
      mouseX < removePlantPosition.x + UiBoxSize / 2 &&
      mouseY > removePlantPosition.y - UiBoxSize / 2 &&
      mouseY < removePlantPosition.y + UiBoxSize / 2
    ) {
      toDrag.pos.x = removePlantPosition.x;
      toDrag.pot.pos.x = removePlantPosition.x;

      toDrag.pos.y = removePlantPosition.y + UiBoxSize / 2 - toDrag.pot.size.y;
      toDrag.pot.pos.y = removePlantPosition.y + UiBoxSize / 2;
    }
  }
}

function mouseReleased() {
  let boxSize = 60;
  if (toUse != null && toUse.name == "Seed Fusion" && toDrag !== null) {
    if (
      mouseX > fusionPos1.x - UiBoxSize / 2 &&
      mouseX < fusionPos1.x + UiBoxSize / 2 &&
      mouseY > fusionPos1.y - UiBoxSize / 2 &&
      mouseY < fusionPos1.y + UiBoxSize / 2
    ) {
      fusionSlot1 = toDrag;
    }
    if (
      mouseX > fusionPos2.x - UiBoxSize / 2 &&
      mouseX < fusionPos2.x + UiBoxSize / 2 &&
      mouseY > fusionPos2.y - UiBoxSize / 2 &&
      mouseY < fusionPos2.y + UiBoxSize / 2
    ) {
      fusionSlot2 = toDrag;
    }
  }
  if (toDrag !== null) {
    if (
      mouseX > removePlantPosition.x - UiBoxSize / 2 &&
      mouseX < removePlantPosition.x + UiBoxSize / 2 &&
      mouseY > removePlantPosition.y - UiBoxSize / 2 &&
      mouseY < removePlantPosition.y + UiBoxSize / 2
    ) {
      removeSlot = toDrag;
    }
  }
  toDrag = null;
}

///////////////////////////////////////////////////////////////////////////////////////////// CLASSES //////////////////////////////////////////////////////////////////////////////////////////////

class pot {
  constructor(x, y, sizeX, sizeY) {
    this.pos = createVector(x, y);
    this.size = createVector(sizeX, sizeY);
  }
  draw() {
    noStroke();
    fill(color("#BDA18B"));
    //rect(this.pos.x-this.size.x/2, this.pos.y-this.size.y , this.size.x, this.size.y );
    quad(
      this.pos.x - this.size.x / 2,
      this.pos.y - this.size.y,
      this.pos.x + this.size.x / 2,
      this.pos.y - this.size.y,
      this.pos.x + this.size.x / 3,
      this.pos.y,
      this.pos.x - this.size.x / 3,
      this.pos.y,
    );
    fill(color("#A68B78"));
    rect(
      this.pos.x - (this.size.x * 1.2) / 2,
      this.pos.y - this.size.y,
      this.size.x * 1.2,
      this.size.y / 5,
    );
  }
}

class plantParameters {
  constructor(x, y) {
    this.newGrassColour = color(200, 255, 200);
    this.grassColour = color(
      pastelColors[Math.round(random(0, pastelColors.length - 1))],
    );
    this.stemColour = color(
      trunkColors[Math.round(random(0, trunkColors.length - 1))],
    );
    this.nodeAngle = random(0.01, 0.9);
    this.branchingAngle = random(0.01, 1);
    this.minBranchLength = random(4, 40);
    this.maxBranchLength = minBranchLength + random(10, 60);
    this.leafLikelihood = 0.75;
    this.maxTrunkWidth = random(5, 40);
    this.trunkTaper = 0.9;
    this.stemChance = random(0.5, 2);
    this.nodeNumber = Math.round(random(200, 1000));
    this.pos = createVector(x, y);
    this.leafType = Math.round(random(0, 2));
    this.leafSize = random(0.5, 2);
    this.nbPoint = Math.round(random(3, 10));
    let customLeafSize = random(0.5, 8);
    this.coordList = generateNonConvexShape(0, 0, this.nbPoint, {
      min: 0,
      max: customLeafSize / 2,
    });
  }
}

class Plant {
  constructor(pot, v_plantParameters = null) {
    this.pot = pot;
    this.parameters =
      v_plantParameters == null
        ? new plantParameters(pot.pos.x, pot.pos.y)
        : v_plantParameters;
    this.pos = createVector(pot.pos.x, pot.pos.y - pot.size.y);
    this.nodes = [];
    this.nodes.push(
      new Stem(this, this, -PI / 2, this.parameters.stemChance, true),
    );
    this.width = this.parameters.maxTrunkWidth / this.parameters.trunkTaper;
  }
  update(nbTick = 1) {
    for (var i = 0; i < this.nodes.length; i++) {
      this.nodes[i].update(nbTick);
    }
    this.nodes.length = min(this.parameters.nodeNumber, this.nodes.length);
  }
  animate() {
    for (var i = 0; i < this.nodes.length; i++) {
      this.nodes[i].animate((i + frameCount) % angles.length);
    }
  }
  draw() {
    for (let n of this.nodes) {
      n.draw();
    }
    this.pot.draw();
  }
  deleteNode(node) {
    this.nodes = this.nodes.filter((item) => item !== node);
  }
}

class Node {
  constructor(root, parent, angle, isFirst = false) {
    this.root = root;
    this.parent = parent;

    this.angle = angle;
    this.pos = parent.pos.copy();
    this.length = 1;
    this.width = 1;
    this.hasSplit = false;
    this.isFirst = isFirst;
  }
  update() {}
  animate() {}
  clampToScreen() {
    this.pos.x = min(max(this.pos.x, this.width), width - this.width);
    this.pos.y = min(max(this.pos.y, this.width), height - this.width);
  }
  split() {}
  draw() {}
}

class Leaf extends Node {
  constructor(root, parent, angle) {
    super(root, parent, angle);
    this.angle += random(PI * 2);
  }
  update(nbTick = 1) {
    if (!this.root.nodes.includes(this.parent)) {
      this.root.deleteNode(this);
    }
    this.length = lerpR(this.length, 10, 0.01, nbTick);
    this.width = this.length * 0.8;
  }
  animate(ang) {
    this.pos = this.parent.pos.copy().add(
      createVector(1, 1)
        .setMag(this.length)
        .setHeading(this.angle + angles[ang]),
    );
    this.clampToScreen();
  }
  draw() {
    if (this.root.parameters.leafType === 0) {
      strokeWeight(this.width * 2 * this.root.parameters.leafSize);
      stroke(
        lerpColor(
          this.root.parameters.newGrassColour,
          this.root.parameters.grassColour,
          this.length / 10,
        ),
      );
      line(this.parent.pos.x, this.parent.pos.y, this.pos.x, this.pos.y);
    } else if (this.root.parameters.leafType === 1) {
      push();
      translate(this.parent.pos.x, this.parent.pos.y);
      rotate(this.angle);
      scale(this.width * this.root.parameters.leafSize);
      /*imageMode(CENTER);
      tint(lerpColor(this.root.parameters.newGrassColour, this.root.parameters.grassColour, this.length / 10));
      image(this.root.parameters.leafShape, 0, 0, this.width * 4 * this.root.parameters.leafSize, this.width * 4 * this.root.parameters.leafSize );*/

      //noStroke();
      //console.log("this.root.parameters.nbPoint = "+this.root.parameters.nbPoint);

      noStroke();
      fill(
        lerpColor(
          this.root.parameters.newGrassColour,
          this.root.parameters.grassColour,
          this.length / 10,
        ),
      );
      beginShape();
      for (let i = 0; i < this.root.parameters.nbPoint; i++) {
        vertex(
          this.root.parameters.coordList[i].x,
          this.root.parameters.coordList[i].y,
        );
      }
      endShape(CLOSE);

      pop();
    } else {
      push();
      translate(this.parent.pos.x, this.parent.pos.y);
      rotate(this.angle);
      scale(this.width * 2 * this.root.parameters.leafSize);
      noStroke();
      fill(
        lerpColor(
          this.root.parameters.newGrassColour,
          this.root.parameters.grassColour,
          this.length / 10,
        ),
      );
      triangle(0, 0, -0.5, -1, 0.5, -1);
      pop();
    }
  }
}

class Stem extends Node {
  constructor(root, parent, angle, stemChance, isFirst = false) {
    super(root, parent, angle, isFirst);
    this.stemChance = stemChance;
    root.nodes.push(new Leaf(this.root, this, this.angle));
  }
  update(nbTick = 1) {
    this.length = min(
      this.length + (random(0.75, 1.25) * nbTick) / this.length,
      this.root.parameters.maxBranchLength,
    );
    this.width = min(
      this.parent.width * this.root.parameters.trunkTaper,
      this.width + nbTick / (this.width * 50),
    );

    for (let i = 0; i < nbTick; i++) {
      if (
        (!this.hasSplit &&
          this.length > this.root.parameters.minBranchLength) ||
        random() > 0.9995
      ) {
        this.hasSplit = true;
        this.split();
      }
    }
    if (!this.root.nodes.includes(this.parent) && !this.isFirst) {
      this.root.deleteNode(this);
    }
  }
  animate(ang) {
    this.pos = this.parent.pos.copy().add(
      createVector(1, 1)
        .setMag(this.length)
        .setHeading(this.angle + angles[ang]),
    );
    this.clampToScreen();
  }
  split() {
    let branchAngle =
      this.angle +
      random(-this.root.parameters.nodeAngle, this.root.parameters.nodeAngle);
    for (var i = 0; i < random(1, 3); i++) {
      this.root.nodes.push(
        random() > this.stemChance
          ? new Leaf(
              this.root,
              this,
              branchAngle +
                random(
                  -this.root.parameters.branchingAngle,
                  this.root.parameters.branchingAngle,
                ),
            )
          : new Stem(
              this.root,
              this,
              branchAngle +
                random(
                  -this.root.parameters.branchingAngle,
                  this.root.parameters.branchingAngle,
                ),
              this.stemChance * this.root.parameters.leafLikelihood,
            ),
      );
    }
  }
  draw() {
    strokeWeight(this.width);
    stroke(
      lerpColor(
        this.root.parameters.newGrassColour,
        this.root.parameters.stemColour,
        this.length / this.root.parameters.minBranchLength,
      ),
    );
    line(this.parent.pos.x, this.parent.pos.y, this.pos.x, this.pos.y);
  }
}

class item {
  constructor(name, usePoint, position, itemImage, elementID, functionToUse) {
    this.name = name;
    this.usePoint = usePoint;
    this.itemImage = itemImage;
    this.pos = position;
    this.elementID = elementID;
    this.functionToUse = functionToUse;
    this.lastTimeUsed = 0;
  }

  draw() {
    push();
    if (this.itemImage != null) {
      imageMode(CENTER);
      image(this.itemImage, this.pos.x, this.pos.y, UiBoxSize, UiBoxSize);
    }
    textSize(20);
    fill(0);
    text(this.usePoint, this.pos.x + 20, this.pos.y - 20);
    pop();
  }
}

//////////////////////////////////////////////////////////////////////////////// STORE ///////////////////////////////////////////////////////////////////////////////////////

function showShop() {
  showStore = !showStore;
  if (showStore) {
    shopModal.style.display = "block";
    additemToShop();
  } else {
    shopModal.style.display = "none";
    clearShop();
  }
}

//Ajouter les items selon l'argent disponible dans le magasin
function additemToShop() {
  var shopItems = Array.from(document.getElementById("shopItems").children);
  var shopLockedItems = Array.from(
    document.getElementById("shopItemsLocked").children,
  );
  var shopInterface = document.getElementById("storeInterface");

  console.log(shopItems);

  for (let i = 0; i < shopItems.length; i++) {
    console.log(shopItems[i]);
    var node;
    if (money >= parseInt(shopItems[i].id.split("-")[0])) {
      node = shopItems[i].cloneNode(true);
    } else {
      node = shopLockedItems[i].cloneNode(true);
    }
    node.id = "";
    shopInterface.appendChild(node);
  }
}

function clearShop() {
  var shopInterface = Array.from(
    document.getElementById("storeInterface").children,
  );

  for (let i = shopInterface.length - 1; i >= 0; i--) {
    console.log("remove child");
    shopInterface[i].remove();
  }
}

//////////////////////////////////////////////////////////////////////////////////// INVENTORY //////////////////////////////////////////////////////////////////////////////////

function showInventory() {
  showInventoryToggle = !showInventoryToggle;
  if (showInventoryToggle) {
    inventoryModal.style.display = "block";
    additemToInventory();
  } else {
    inventoryModal.style.display = "none";
    clearInventory();
  }
}

//Ajouter les items selon l'argent disponible dans le magasin
function additemToInventory() {
  var inventoryInterface = document.getElementById("inventoryInterface");

  for (let i = 0; i < inventory.length; i++) {
    console.log(inventory[i]);
    var node;
    let item = document.getElementById(inventory[i].elementID);
    node = item.cloneNode(true);

    node.id = "";
    inventoryInterface.appendChild(node);
  }
}

function clearInventory() {
  var inventoryInterface = Array.from(
    document.getElementById("inventoryInterface").children,
  );

  for (let i = inventoryInterface.length - 1; i >= 0; i--) {
    console.log("remove child");
    inventoryInterface[i].remove();
  }
}

///////////////////////////////////////////////////////////////////////////////////////// BUY OBJECTS /////////////////////////////////////////////////////////////////////////////

function buySeed() {
  //console.log("buySeed");
  showShop();
  money -= 20;
  //console.log("Money left = "+money);
  plants.push(new Plant(new pot(width / 2, height / 2, 40, 40)));
}

function buySecator() {
  //console.log("buySeed");
  showShop();
  money -= 40;
  //console.log("Money left = "+money);
  registerToInventory(
    new item(
      "Secator",
      5,
      { x: 0, y: 0 },
      sprites.secator,
      "secatorItem",
      useSecator,
    ),
  );
}

function buyFusion() {
  //console.log("buySeed");
  showShop();
  money -= 80;
  //console.log("Money left = "+money);
  registerToInventory(
    new item("Seed Fusion", 1, { x: 0, y: 0 }, null, "fusionItem", useFusion),
  );
}

function registerToInventory(item) {
  let alreadyExist = inventory.find((element) => element.name == item.name);
  if (!alreadyExist) {
    inventory.push(item);
  } else {
    alreadyExist.usePoint += item.usePoint;
  }
}

///////////////////////////////////////////////////////////////////////////////////////// TOOLS //////////////////////////////////////////////////////////////////////////////

function tools() {
  sellPlant();

  if (toUse != null && Date.now() - toUse.lastTimeUsed > 300) {
    toUse.functionToUse();
  }
  if (toUse != null && !showExitButtonForUseItem) {
    stopUseItemButton.classList.remove("d-none");
    showExitButtonForUseItem = true;
  } else if (toUse == null && showExitButtonForUseItem) {
    stopUseItemButton.classList.add("d-none");
    showExitButtonForUseItem = false;
  }
}

function useSecatorFromInventory() {
  toUse = inventory.find((element) => element.name == "Secator");
  showInventory();
}

function useSeedFusionFromInventory() {
  toUse = inventory.find((element) => element.name == "Seed Fusion");
  showInventory();
}

function useFusion() {
  //dessiner deux emplacement et un bouton annuler

  toUse.pos = { x: mouseX, y: mouseY };
  toUse.draw();

  backDraw.clear();
  backDraw.push();
  backDraw.noStroke();
  backDraw.fill(color("#dcd9bf"));
  backDraw.rectMode(CENTER);
  backDraw.rect(fusionPos1.x, fusionPos1.y, UiBoxSize, UiBoxSize, 10);
  backDraw.rect(fusionPos2.x, fusionPos2.y, UiBoxSize, UiBoxSize, 10);
  backDraw.pop();

  //console.log(backDraw);

  //si une plante en mode drag, la clipper dans le slot -> déplacé vers mouseDragged()

  //si deux plantes dans les slots -> montrer un bouton fusion

  if (fusionSlot1 != null && fusionSlot2 != null) {
    plants.push(
      new Plant(
        new pot(width / 2, height / 2, 40, 40),
        createParamsFromPlants(fusionSlot1, fusionSlot2),
      ),
    );

    fusionSlot1 = null;
    fusionSlot2 = null;
    isFusionning = false;
    useToolInHand();
  }

  //spawner une plante fusionnée
}

function useSecator() {
  toUse.pos = { x: mouseX, y: mouseY };
  toUse.draw();

  let overedNode = getOveredNode();
  if (overedNode.node != null && !overedNode.node.isFirst) {
    push();
    stroke(color(255, 0, 0));
    strokeWeight(2);
    line(
      overedNode.toCutPos.x - 8,
      overedNode.toCutPos.y - 8,
      overedNode.toCutPos.x + 8,
      overedNode.toCutPos.y + 8,
    );
    line(
      overedNode.toCutPos.x - 8,
      overedNode.toCutPos.y + 8,
      overedNode.toCutPos.x + 8,
      overedNode.toCutPos.y - 8,
    );
    pop();

    //circle(overedNode.toCutPos.x, overedNode.toCutPos.y, 20);
  }
  if (mouseButton == "left" && mouseIsPressed) {
    console.log(overedNode);
    if (overedNode.node != null) {
      console.log("TRIMMED !");
      overedNode.node.root.deleteNode(overedNode.node);
      useToolInHand();
    }
  }
}

function useToolInHand() {
  toUse.lastTimeUsed = Date.now();
  toUse.usePoint--;
  if (toUse.usePoint < 1) {
    inventory = inventory.filter(function (item) {
      return item.name !== toUse.name;
    });
    toUse = null;
  }
}

function stopUseItem() {
  toUse = null;
  fusionSlot1 = null;
  fusionSlot2 = null;
}

function sellPlant() {
  if (toDrag) {
    backDraw.push();
    backDraw.noStroke();
    backDraw.fill(color("#dcd9bf"));
    backDraw.rectMode(CENTER);
    backDraw.rect(
      removePlantPosition.x,
      removePlantPosition.y,
      UiBoxSize,
      UiBoxSize,
      10,
    );
    backDraw.rect(
      removePlantPosition.x,
      removePlantPosition.y,
      UiBoxSize,
      UiBoxSize,
      10,
    );

    backDraw.stroke(color(255, 0, 0));
    backDraw.strokeWeight(4);
    backDraw.line(
      removePlantPosition.x - UiBoxSize / 2 + 10,
      removePlantPosition.y - UiBoxSize / 2 + 10,
      removePlantPosition.x + UiBoxSize / 2 - 10,
      removePlantPosition.y + UiBoxSize / 2 - 10,
    );
    backDraw.line(
      removePlantPosition.x - UiBoxSize / 2 + 10,
      removePlantPosition.y + UiBoxSize / 2 - 10,
      removePlantPosition.x + UiBoxSize / 2 - 10,
      removePlantPosition.y - UiBoxSize / 2 + 10,
    );

    backDraw.pop();
  }

  if (removeSlot != null) {
    for (let i = 0; i < plants.length; i++) {
      if (plants[i] == removeSlot) {
        plants = plants.filter(function (plant) {
          return plant !== plants[i];
        });

        money += 15;
      }
    }
  }
}

///////////////////////////////////////////////////////////////////////// MODALS AND INTERFACE //////////////////////////////////////////////////////////////////////////

// When the user clicks on <span> (x), close the modal
closeStore.onclick = function () {
  showShop();
};
closeInventory.onclick = function () {
  showInventory();
};
stopUseItemButton.onclick = function () {
  stopUseItem();
};

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
  if (event.target == shopModal) {
    showShop();
  } else if (event.target == inventoryModal) {
    showInventory();
  }
};

///////////////////////////////////////////////////////////////////////// LOAD MODE ///////////////////////////////////////////////////////////////////////////////////

function useLoadMode(fixedupdate) {
  let progression = map(index, 0, targetIndex, 0, width / 2);
  push();
  noStroke();
  fill(200);
  rect(width / 2 - width / 4, height / 2, width / 2, height / 2 + 30);
  fill(255);
  rect(width / 2 - width / 4, height / 2, progression, height / 2 + 30);
  pop();

  if (loadParam == null) {
    let targetIndex = fixedupdate;
    let index = 0;
    loadParam = { targetIndex: targetIndex, index: index };
  } else {
    if (loadParam.index < loadParam.targetIndex) {
      /*for( let y = 0; y < plants.length; y++ ){
        let plant = plants[y];
        plant.update(100);
      }

      loadParam.index += 100;*/
      for (let i = 0; i < 100; i++) {
        for (let y = 0; y < plants.length; y++) {
          let plant = plants[y];
          plant.update(1);
        }
        money += 0.001;
      }
      loadParam.index += 100;
    } else {
      loadmode = false;
      frameElapsedTime = Date.now();
    }
  }
}

///////////////////////////////////////////////////////////////// UTILITIES ////////////////////////////////////////////////////////////////////////////////////////////

function lerpR(value, target, alpha, repetitions) {
  return target + (value - target) * Math.pow(1 - alpha, repetitions);
}

function generateNonConvexShape(centerX, centerY, numPoints, radiusRange) {
  const points = [];

  // Générer des points aléatoires autour du centre
  for (let i = 0; i < numPoints; i++) {
    const angle = (Math.PI * 2 * i) / numPoints; // Divise l'angle sur 360°
    const radius =
      Math.random() * (radiusRange.max - radiusRange.min) + radiusRange.min;

    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    points.push({ x, y });
  }

  // Retourner la liste des points
  return points;
}

function getOveredNode() {
  let sortedPlants = Array.from(plants).sort((a, b) => {
    let distA = dist(a.pos.x, a.pos.y, mouseX, mouseY);
    let distB = dist(b.pos.x, b.pos.y, mouseX, mouseY);
    return distA - distB;
  });

  let closest = Infinity;
  let toReturn = null;
  let toReturnCutPos = null;

  for (let i = 0; i < sortedPlants.length; i++) {
    for (let y = 0; y < sortedPlants[i].nodes.length; y++) {
      let a = sortedPlants[i].nodes[y].pos;
      let b = sortedPlants[i].nodes[y].parent.pos;

      let medianPoint = { x: lerp(a.x, b.x, 0.5), y: lerp(a.y, b.y, 0.5) };

      //console.log(dist( mouseX, mouseY, closestPointOnLine.x, closestPointOnLine.y ));
      let distanceClick = dist(mouseX, mouseY, medianPoint.x, medianPoint.y);
      if (sortedPlants[i].nodes[y] instanceof Stem && distanceClick < closest) {
        console.log("distanceClick = " + distanceClick);
        closest = distanceClick;
        toReturn = sortedPlants[i].nodes[y];
        toReturnCutPos = medianPoint;
      }
    }
  }
  return { node: toReturn, toCutPos: toReturnCutPos };
}

function createParamsFromPlants(plant1, plant2) {
  let parameter = new plantParameters(0, 0);
  let rand = random(0, 1);
  let balance = 0.7; //more chance for the first plant

  parameter.newGrassColour =
    rand > balance
      ? plant2.parameters.newGrassColour
      : plant1.parameters.newGrassColour;
  rand = random(0, 1);
  parameter.grassColour =
    rand > balance
      ? plant2.parameters.grassColour
      : plant1.parameters.grassColour;
  rand = random(0, 1);
  parameter.stemColour =
    rand > balance
      ? plant2.parameters.stemColour
      : plant1.parameters.stemColour;
  rand = random(0, 1);
  parameter.nodeAngle =
    rand > balance ? plant2.parameters.nodeAngle : plant1.parameters.nodeAngle;
  rand = random(0, 1);
  parameter.branchingAngle =
    rand > balance
      ? plant2.parameters.branchingAngle
      : plant1.parameters.branchingAngle;
  rand = random(0, 1);
  parameter.minBranchLength =
    rand > balance
      ? plant2.parameters.minBranchLength
      : plant1.parameters.minBranchLength;
  rand = random(0, 1);
  parameter.maxBranchLength =
    rand > balance
      ? plant2.parameters.maxBranchLength
      : plant1.parameters.maxBranchLength;
  rand = random(0, 1);
  parameter.leafLikelihood =
    rand > balance
      ? plant2.parameters.leafLikelihood
      : plant1.parameters.leafLikelihood;
  rand = random(0, 1);
  parameter.maxTrunkWidth =
    rand > balance
      ? plant2.parameters.maxTrunkWidth
      : plant1.parameters.maxTrunkWidth;
  rand = random(0, 1);
  parameter.trunkTaper =
    rand > balance
      ? plant2.parameters.trunkTaper
      : plant1.parameters.trunkTaper;
  rand = random(0, 1);
  parameter.stemChance =
    rand > balance
      ? plant2.parameters.stemChance
      : plant1.parameters.stemChance;
  rand = random(0, 1);
  parameter.nodeNumber =
    rand > balance
      ? plant2.parameters.nodeNumber
      : plant1.parameters.nodeNumber;
  rand = random(0, 1);
  parameter.pos =
    rand > balance ? plant2.parameters.pos : plant1.parameters.pos;
  rand = random(0, 1);
  parameter.leafType =
    rand > balance ? plant2.parameters.leafType : plant1.parameters.leafType;
  rand = random(0, 1);
  parameter.leafSize =
    rand > balance ? plant2.parameters.leafSize : plant1.parameters.leafSize;
  rand = random(0, 1);
  parameter.nbPoint =
    rand > balance ? plant2.parameters.nbPoint : plant1.parameters.nbPoint;
  rand = random(0, 1);
  parameter.customLeafSize =
    rand > balance
      ? plant2.parameters.customLeafSize
      : plant1.parameters.customLeafSize;
  rand = random(0, 1);
  parameter.coordList =
    rand > balance ? plant2.parameters.coordList : plant1.parameters.coordList;
  rand = random(0, 1);

  return parameter;
}

window.addEventListener("resize", resizeCanva);

function resizeCanva() {
  console.log("Resized !");

  setTimeout(function () {
    console.log(window.innerWidth);
  }, 10);
  setTimeout(function () {
    resizeCanvas(windowWidth, windowHeight);
    backDraw.resizeCanvas(windowWidth, windowHeight);
    fusionPos1 = { x: (windowWidth / 20) * 9 - 25, y: windowHeight / 1.5 - 25 };
    fusionPos2 = {
      x: windowWidth - (windowWidth / 20) * 9 - 25,
      y: windowHeight / 1.5 - 25,
    };
    removePlantPosition = { x: windowWidth - 50, y: 50 };
    console.log(removePlantPosition);
  }, 10);
}
