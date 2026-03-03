<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const mouseX = ref(0)
const mouseY = ref(0)

const props = defineProps<{
  label: string | null | undefined
}>()

onMounted(() => {
  window.addEventListener('mousemove', updatePosition)
})
onBeforeUnmount(() => {
  window.removeEventListener('mousemove', updatePosition)
})

function updatePosition(e: MouseEvent) {
  mouseX.value = e.clientX
  mouseY.value = e.clientY
}
</script>

<template>
  <div
    class="text-white-800 text-xs doto-text font-medium me-2 px-2.5 py-2.5 rounded-sm border border-white-500 fixed pointer-events-none translate-x-4 -translate-y-10 glass-effect"
    ref="mousePointer"
    :style="{ left: mouseX + 'px', top: mouseY + 'px' }"
  >
    <div class="text-white">
      {{ props.label ? '[ ' + props.label + ' ]' : 'x:' + mouseX + ' y:' + mouseY }}
    </div>
  </div>
</template>

<style scoped></style>
