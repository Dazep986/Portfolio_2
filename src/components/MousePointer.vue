<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import TagComponent from '@/components/TagComponent.vue'

const mouseX = ref(0)
const mouseY = ref(0)

const props = defineProps<{
  label: string | null | undefined
  description?: string
  tags?: string[]
  thumbnail?: string
  date?: string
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
    class="text-white-800 text-xs doto-text font-medium me-2 px-2.5 py-2.5 rounded-sm border border-white-500 fixed pointer-events-none translate-x-4 -translate-y-10 glass-effect max-w-80"
    ref="mousePointer"
    :style="{ left: mouseX + 'px', top: mouseY + 'px' }"
  >
    <div class="text-white">
      <h2>
        {{ props.label ? '[ ' + props.label + ' ]' : 'x:' + mouseX + ' y:' + mouseY }}
      </h2>
      <img class="mt-3 max-h-52" :src="thumbnail" v-if="thumbnail" />
      <div class="mt-3 flex h-5" v-if="props.tags || props.date">
        <TagComponent class="mr-1" v-if="props.date" :toShow="props.date" />
        <TagComponent class="mr-1" v-for="(tag, index) in props.tags" :key="index" :toShow="tag" />
      </div>
      <span class="mt-3 block" v-if="description" v-html="description"></span>
    </div>
  </div>
</template>

<style scoped></style>
