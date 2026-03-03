import p5 from 'p5'
import { System } from './solarSystem/system'
import { SpaceShip, SpaceShipBehavior } from './solarSystem/spaceship'
import { Planet } from './solarSystem/planet'
import {
  p5Ready,
  selectedSystemRef,
  selector,
  systemsRef,
  middleMouseclickAppened,
} from '@/stores/spaceStore'
import { updateSelector } from '@/stores/spaceStore'
import dataLoader from './dataLoader'
import type { SpaceObject } from './solarSystem/spaceObject'
import { Poline } from 'poline'
import convert from 'color-convert'

export const sketch = (p: p5) => {
  const systems: System[] = []
  let camPosX = 0
  let camPosY = 0
  let camPosZ = 0
  let selectedSystem: System | null = null
  let planetList: Planet[] = []

  const spaceShips: SpaceShip[] = []

  let cam: p5.Camera
  let camInMovement = false

  //let glowShader: p5.Shader | undefined = undefined

  let ready = false

  let bkg: p5.Image | undefined = undefined
  let bkg2: p5.Image | undefined = undefined

  p.setup = async () => {
    p.createCanvas(innerWidth, innerHeight, p.WEBGL)
    p.frameRate(25)

    const shader = await p.loadShader('/shaders/holographic.vert', '/shaders/holographic.frag')
    const shaderUnicolor = await p.loadShader(
      '/shaders/holographic_unicolor.vert',
      '/shaders/holographic_unicolor.frag',
    )
    const model = await p.loadModel('/models/ship.obj')
    const texture = await p.loadImage('/textures/ship_Texture.png')

    const dataLoaderInstance = new dataLoader()
    dataLoaderInstance.generateSystemsFromData(systems, p)

    /*const colorPaletteGenerator = new ColorPaletteGenerator()
    const palette = colorPaletteGenerator.getDistributedPalette({
      minBrightness: 80,
      maxBrightness: 100,
      length: systems.length,
    })*/

    const palette = new Poline({ numPoints: systems.length / 2 }).colors.map(
      ([h, s, l]) => '#' + convert.hsl.hex(h, s * 100, l * 100),
    )
    systems.forEach((system, index) => {
      console.log(clampHexColor(palette[index]!, 200, 255))
      if (palette[index]) system.setColor(clampHexColor(palette[index]!, 40, 80))
      if (system.sun) system.sun.sunShader = shaderUnicolor
      if (system.planets) {
        planetList = planetList.concat(system.planets)
        system.planets.forEach((planet) => {
          planet.planetShader = shaderUnicolor
          planet.tick(p.millis() / 1000)
        })
      }
    })

    systemsRef.value = systems
    p5Ready.value = true

    if (selectedSystemRef.value === null && systems.length > 0) {
      selectedSystemRef.value = systems[0] ?? null
    }

    for (let i = 0; i < planetList.length * 2; i++) {
      spaceShips.push(
        new SpaceShip(p, 'Avator', 150, 0, 0, 0, [
          SpaceShipBehavior.FollowMouse,
          SpaceShipBehavior.FreeFlight,
          SpaceShipBehavior.GoToPlanet,
        ]),
      )
    }

    /*const vertexShader = `
      attribute vec3 aPosition;
      varying vec2 vTexCoord;

      void main() {
          // Transformation de [-1,1] → [0,1] pour les coords de texture
          vTexCoord = (aPosition.xy + 1.0) * 0.5;
          gl_Position = vec4(aPosition, 1.0);
      }
    `
    //glowShader = p.createFilterShader('/shaders/glow.glsl')

    glowShader = await p.loadShader(vertexShader, '/shaders/glow.glsl')*/

    spaceShips.forEach((spaceShip) => {
      const planet = planetList[Math.floor(Math.random() * planetList.length)]
      spaceShip.x = planet!.x
      spaceShip.y = planet!.y
      spaceShip.z = planet!.z
      spaceShip.planetList = planetList

      if (systems) {
        const rndSys = Math.floor(Math.random() * systems.length)
        if (systems[rndSys] && systems[rndSys].planets) {
          const rndPla = Math.floor(Math.random() * systems[rndSys].planets.length)
          if (systems[rndSys].planets[rndPla]) {
            spaceShip.targetPlanet = systems[rndSys].planets[rndPla]
          }
        }
      }
      spaceShip.shipShader = shader
      spaceShip.shipModel = model
      spaceShip.shipTexture = texture
    })

    cam = p.createCamera()
    cam.setPosition(0, 1000, 500)
    cam.lookAt(0, 0, 0)
    p.setCamera(cam)

    bkg = await p.loadImage('/textures/night_stars.png')
    bkg2 = await p.loadImage('/textures/nebula.png')

    ready = true
  }

  p.draw = () => {
    if (!ready) return

    p.clear()
    p.fill(255)

    systems.forEach((system) => {
      system.tick(p.millis() / 1000)
    })
    spaceShips.forEach((spaceShip) => {
      spaceShip.update(p)
    })

    cam.setPosition(
      camPosX + (p.mouseX - p.width / 2) / 50,
      camPosY - (p.mouseY - p.height / 2) / 50,
      500 + camPosZ,
    )
    updateCam()

    //@ts-expect-error - drawing context not in ts
    p.drawingContext.disable(p.drawingContext.DEPTH_TEST)

    const nebulaSize = 6000
    const dist = 0.5

    p.noStroke()

    if (bkg && bkg2) {
      let offset = 0.2
      p.push()
      p.translate(
        offset * camPosX + 500,
        offset * camPosY - 2500 * dist,
        offset * camPosZ - 1500 * dist,
      )
      p.rotateX((3.14 / 6) * 5)
      p.tint(255, 200, 200, 100)
      p.texture(bkg2)
      p.plane(nebulaSize + 500, nebulaSize)
      p.pop()

      offset = 0
      p.push()
      p.translate(
        offset * camPosX - 500,
        offset * camPosY - 2500 * dist,
        offset * camPosZ - 1500 * dist,
      )
      p.rotateY(0)
      p.rotateX(90)
      p.tint(255, 100)
      p.scale(1, 1, 1)
      p.texture(bkg2)
      p.plane(nebulaSize + 500, nebulaSize)
      p.pop()

      offset = 0.1
      p.push()
      p.translate(
        offset * camPosX - 1000,
        offset * camPosY - 2500 * dist,
        offset * camPosZ - 1500 * dist,
      )
      p.rotateY(0)
      p.rotateX(3.14)
      p.tint(255, 100)
      p.scale(-1, 1, 1)
      p.texture(bkg2)
      p.plane(nebulaSize + 500, nebulaSize)
      p.pop()

      offset = 0.5
      p.push()
      p.translate(offset * camPosX + 500, offset * camPosY - 2500, offset * camPosZ - 1500)
      p.rotateX(90)
      p.fill(255)
      p.tint(255, 200)
      p.texture(bkg)
      p.plane(6000)
      p.pop()
      offset = 0.8
      p.push()
      p.translate(offset * camPosX + 500, offset * camPosY - 2500, offset * camPosZ - 1500)
      p.rotateX(90)
      p.fill(255)
      p.tint(255, 200)
      p.texture(bkg)
      p.plane(6000)
      p.pop()
    }

    //@ts-expect-error - drawing context not in ts
    p.drawingContext.enable(p.drawingContext.DEPTH_TEST)

    selector.draw(p, cam)
    //drawGrid()

    systems.forEach((system) => {
      system.draw(selector)
    })
    spaceShips.forEach((spaceShip) => {
      spaceShip.draw(p)
    })
  }

  p.keyPressed = () => {
    if (p.key === 'q' || p.key === 'a') {
      camPosX -= 10
    }
    if (p.key === 'd') {
      camPosX += 10
    }
    if (p.key === 'z' || p.key === 'w') {
      camPosY -= 10
    }
    if (p.key === 's') {
      camPosY += 10
    }
  }

  p.mouseWheel = (event: WheelEvent) => {
    selectedSystemRef.value = null
    selectedSystem = null
    // based on deltaY.
    if (event.deltaY > 0) {
      //camScale *= 0.9
      camPosY += 100
    } else if (event.deltaY < 0) {
      //camScale *= 1.1
      camPosY -= 100
    }
  }

  let isMiddleDragging = false
  let lastMX = 0
  let lastMY = 0

  p.mousePressed = () => {
    if (p.mouseButton.center) {
      isMiddleDragging = true
      lastMX = p.mouseX
      lastMY = p.mouseY
    }
    raycastClickOnElements()
  }

  p.mouseMoved = () => {
    raycastClickOnElements()
  }

  p.mouseReleased = () => {
    if (!p.mouseButton.center) {
      isMiddleDragging = false
    }
  }

  p.mouseDragged = () => {
    if (isMiddleDragging) {
      selectedSystemRef.value = null
      selectedSystem = null

      const dx = p.mouseX - lastMX
      const dy = p.mouseY - lastMY

      camPosX -= dx
      camPosZ += dy

      lastMX = p.mouseX
      lastMY = p.mouseY

      middleMouseclickAppened.value = true
    }
  }

  function updateCam() {
    if (selectedSystemRef) {
      //Si le système sélectionné a changé, on recentre la caméra sur le soleil du nouveau système sélectionné
      if (selectedSystemRef.value != selectedSystem) {
        if (selectedSystemRef.value) {
          const speed = (0.2 * 10) / p.frameRate()
          camPosX = p.lerp(camPosX, selectedSystemRef.value.sun!.x, speed)
          camPosY = p.lerp(camPosY, selectedSystemRef.value.sun!.y + 1000, speed)
          camPosZ = p.lerp(camPosZ, selectedSystemRef.value.sun!.z, speed)

          camInMovement = true
        }
      }

      //si le système sélectionné n'est pas encore arrivé à destination, on continue de le déplacer
      if (
        selectedSystemRef.value &&
        selectedSystemRef.value.sun &&
        p5.Vector.dist(
          new p5.Vector(
            selectedSystemRef.value.sun.x,
            selectedSystemRef.value.sun.y + 1000,
            selectedSystemRef.value.sun.z,
          ),
          new p5.Vector(camPosX, camPosY, camPosZ),
        ) < 10
      ) {
        selectedSystem = selectedSystemRef.value
        camInMovement = false
      }

      //Si le système sélectionné a changé, on recentre la caméra sur le soleil du nouveau système sélectionné
      if (selectedSystemRef.value && selectedSystemRef.value == selectedSystem && camInMovement) {
        const speed = (0.2 * 10) / p.frameRate()
        camPosX = p.lerp(camPosX, selectedSystemRef.value.sun!.x, speed)
        camPosY = p.lerp(camPosY, selectedSystemRef.value.sun!.y + 1000, speed)
        camPosZ = p.lerp(camPosZ, selectedSystemRef.value.sun!.z, speed)
        if (
          selectedSystemRef.value &&
          selectedSystemRef.value.sun &&
          p5.Vector.dist(
            new p5.Vector(
              selectedSystemRef.value.sun.x,
              selectedSystemRef.value.sun.y + 1000,
              selectedSystemRef.value.sun.z,
            ),
            new p5.Vector(camPosX, camPosY, camPosZ),
          ) < 10
        ) {
          camInMovement = false
        }
      }
    }
  }

  /*
  function drawGrid() {
    const gridSize = 1000
    const step = 10

    for (let x = 0; x <= gridSize; x += step) {
      for (let z = 0; z <= gridSize; z += step) {
        p.stroke(255)
        p.line(x, z, 0, x, z + step, 0)
        p.line(x, z, 0, x + step, z, 0)
      }
    }
  }*/

  function raycastClickOnElements() {
    let hovered: SpaceObject | null = null
    let clicked: SpaceObject | null = null

    const objectClicked = (obj: SpaceObject) => {
      return (
        p5.Vector.dist(p.worldToScreen(obj.x, obj.y, 0), new p5.Vector(p.mouseX, p.mouseY, 0)) <
        p5.Vector.dist(
          p.worldToScreen(obj.x, obj.y, 0),
          p.worldToScreen(obj.x + obj.size, obj.y, 0),
        )
      )
    }

    for (const system of systems) {
      system.planets?.forEach((planet) => {
        if (objectClicked(planet)) {
          if (p.mouseIsPressed) {
            clicked = planet
          } else {
            hovered = planet
          }
          return
        }
      })

      if (system.sun) {
        if (objectClicked(system.sun)) {
          if (p.mouseIsPressed) {
            clicked = system.sun
          } else {
            hovered = system.sun
          }
          break
        }
      }
    }

    selector.preselectedObject = hovered
    if (clicked) selector.selectedObject = clicked

    updateSelector()
  }

  function clampHexColor(hex: string, min = 0, max = 255) {
    const hsl = convert.hex.hsl(hex)

    hsl[2] = Math.min(max, Math.max(min, hsl[2]))

    return `#${convert.hsl.hex(hsl)}`
  }
}
