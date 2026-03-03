import p5 from 'p5'
import { SpaceObject } from './spaceObject'

export class Sun extends SpaceObject {
  color: p5.Color
  sunShader: p5.Shader | undefined = undefined

  constructor(name: string, radius: number, x: number, y: number, color: p5.Color) {
    super(name, radius, x, y, 0)
    this.color = color
  }

  draw(p: p5, sizeOffset: number = 0, isGlitching: boolean = false): void {
    if (this.sunShader) {
      p.push()
      p.noStroke()
      p.fill(this.color)
      p.translate(this.x, this.y, 0)
      p.resetShader()
      p.shader(this.sunShader)
      this.sunShader.setUniform('uTime', p.millis() / 1000.0)
      this.sunShader.setUniform('uGlitch', isGlitching)
      const r = p.red(this.color) // 120
      const g = p.green(this.color) // 200
      const b = p.blue(this.color) // 8
      this.sunShader.setUniform('uColor', [r / 255.0, g / 255.0, b / 255.0, 1])
      p.sphere(this.size + sizeOffset)
      p.translate(-this.x, -this.y, 0)
      p.pop()
    }
  }
}
