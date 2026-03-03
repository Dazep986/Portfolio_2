import { shallowRef, ref } from 'vue'
import type { System } from '@/assets/space/solarSystem/system'
import { Selector } from '@/assets/space/solarSystem/selector'

export const systemsRef = shallowRef<System[]>([])
export const selectedSystemRef = shallowRef<System | null>(null)
export const p5Ready = shallowRef<boolean>(false)

export const selector = new Selector('#ffffff')
export const selectorUpdated = ref<boolean>(false)

export const middleMouseclickAppened = ref<boolean>(false)

export function updateSelector() {
  selectorUpdated.value = !selectorUpdated.value
}

export function resetStore() {
  systemsRef.value = []
  selectedSystemRef.value = null
  p5Ready.value = false
  selectorUpdated.value = false
  selector.reset?.()
}

export function selectorDeselect() {
  selector.selectedObject = null
  updateSelector()
}
