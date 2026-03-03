import p5 from 'p5'

export class StarCloud {
  stars: { x: number; y: number; z: number; s: number; r: number; g: number; b: number }[] = []
  p: p5

  constructor(x: number, y: number, z: number, numStars: number, spread: number, p: p5) {
    for (let i = 0; i < numStars; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = Math.random() * spread

      this.stars.push({
        x: x != undefined ? x + r * Math.sin(phi) * Math.cos(theta) : 0,
        y: y != undefined ? y + r * Math.sin(phi) * Math.sin(theta) : 0,
        z: z != undefined ? z + r * Math.cos(phi) : 0,
        s: r / spread,
        r: 255 - Math.random() * 50,
        g: 255 - Math.random() * 50,
        b: 255 - Math.random() * 50,
      })
    }

    this.p = p
  }

  draw() {
    this.p.push()
    this.p.noStroke()
    for (let i = 0; i < this.stars.length; i++) {
      this.p.push()
      if (this.stars[i] != undefined) {
        this.p.fill(this.stars[i]!.r, this.stars[i]!.g, this.stars[i]!.b)
      }
      this.p.translate(this.stars[i]?.x ?? 0, this.stars[i]?.y ?? 0, this.stars[i]?.z ?? 0)
      this.p.rotateX(90)
      this.p.plane(this.stars[i] ? 2 - this.stars[i]!.s : 2)
      this.p.pop()
    }
    this.p.pop()
  }
}
