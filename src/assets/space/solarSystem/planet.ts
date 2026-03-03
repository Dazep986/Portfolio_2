import { Sun } from './sun'
import p5 from 'p5'
import { SpaceObject } from './spaceObject'
import type { ObjectData } from '@/types/objectData'

export class Planet extends SpaceObject {
  color: p5.Color
  description: string = ''
  revolutionSpeed: number = 0.01
  distanceFromSun: number = 10
  angleFromSun: number = 0
  sun: Sun | null = null

  p: p5

  shape: p5.Geometry
  planetShader: p5.Shader | undefined = undefined

  constructor(
    p: p5,
    name: string,
    radius: number,
    revolutionSpeed: number,
    x: number,
    y: number,
    color: p5.Color,
    sun: Sun | null = null,
    distanceFromSun: number = 100,
    angleFromSun: number = 0,
    projectData?: ObjectData,
  ) {
    super(name, radius, x, y)
    this.color = color
    this.sun = sun
    this.distanceFromSun = distanceFromSun
    this.revolutionSpeed = revolutionSpeed
    this.angleFromSun = angleFromSun
    this.p = p
    this.data = projectData

    this.shape = p.buildGeometry(function () {
      p.sphere(radius)
    })
  }

  setDescription(description: string): void {
    this.description = description
  }

  private _orbit(time: number): void {
    if (this.sun === null) return

    this.x =
      this.sun.x + Math.cos(time * this.revolutionSpeed + this.angleFromSun) * this.distanceFromSun
    this.y =
      this.sun.y + Math.sin(time * this.revolutionSpeed + this.angleFromSun) * this.distanceFromSun
  }

  drawOrbit(p: p5): void {
    if (this.sun === null) return

    const step = 1 / (0.01 * 2 * Math.PI * this.distanceFromSun)
    const numPoints = Math.round((2 * Math.PI) / step)

    p.push()
    p.noStroke()
    p.fill(255)
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2
      const orbitX = this.sun.x + Math.cos(angle) * this.distanceFromSun
      const orbitY = this.sun.y + Math.sin(angle) * this.distanceFromSun
      p.ellipse(orbitX, orbitY, 2)

      //Maybe more optimised than the ellipses with webgl, to benchmark later
      /*
      this.p.fill(255)
      this.p.translate(orbitX, orbitY, 0)
      this.p.rotateX(90)
      this.p.plane(2)*/
    }
    p.pop()
  }

  tick(time: number): void {
    this._orbit(time)
  }

  draw(p: p5, sizeOffset: number = 0, isGlitching: boolean = false): void {
    if (this.planetShader) {
      p.push()
      this.drawOrbit(p)
      p.noStroke()
      p.fill(this.color)
      p.translate(this.x, this.y, 0)
      p.scale(1 + sizeOffset / 10)
      p.resetShader()
      p.shader(this.planetShader)
      this.planetShader.setUniform('uTime', p.millis() / 1000.0)
      this.planetShader.setUniform('uGlitch', isGlitching)
      const r = p.red(this.color) // 120
      const g = p.green(this.color) // 200
      const b = p.blue(this.color) // 8
      this.planetShader.setUniform('uColor', [r / 255.0, g / 255.0, b / 255.0, 1])
      p.model(this.shape)
      p.pop()
    }
  }
}
