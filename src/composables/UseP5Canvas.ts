import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import p5 from 'p5'

export function useP5Canvas(container: Ref<HTMLElement | null>, sketchFn: (p: p5) => void) {
  let instance: p5 | null = null

  onMounted(() => {
    if (!container.value) return
    instance = new p5(sketchFn, container.value)

    window.addEventListener('resize', () => {
      instance?.resizeCanvas(window.innerWidth, window.innerHeight)
    })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', () => {
      instance?.resizeCanvas(window.innerWidth, window.innerHeight)
    })
    instance?.remove()
    instance = null
  })

  return { instance }
}
