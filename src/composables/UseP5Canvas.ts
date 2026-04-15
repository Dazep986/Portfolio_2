import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import p5 from 'p5'

export let hasFocus = false

export function useP5Canvas(container: Ref<HTMLElement | null>, sketchFn: (p: p5) => void) {
  let instance: p5 | null = null

  onMounted(() => {
    if (!container.value) return
    instance = new p5(sketchFn, container.value)

    window.addEventListener('resize', () => {
      instance?.resizeCanvas(window.innerWidth, window.innerHeight)
    })
    const canvasClick = document.querySelector(
      '#app > main > div.grid.grid-cols-12.grid-rows-12.fixed.left-0.top-0.w-full.h-full',
    )
    window.addEventListener('mouseover', (e) => {
      const element = e?.target as HTMLElement
      hasFocus = element == canvasClick
    })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', () => {
      instance?.resizeCanvas(window.innerWidth, window.innerHeight)
    })
    const canvasClick = document.querySelector(
      '#app > main > div.grid.grid-cols-12.grid-rows-12.fixed.left-0.top-0.w-full.h-full',
    )
    window.removeEventListener('mouseover', (e) => {
      const element = e?.target as HTMLElement
      hasFocus = element == canvasClick
    })
    instance?.remove()
    instance = null
  })

  return { instance }
}
