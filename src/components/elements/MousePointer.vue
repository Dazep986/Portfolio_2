<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import TagComponent from '@/components/elements/TagComponent.vue'
import type { ProjectData, CategoryData } from '@/types/objectData'

const mouseX = ref(0)
const mouseY = ref(0)

const props = defineProps<{
  label: string | null | undefined

  data?: ProjectData | CategoryData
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
        {{
          props.data?.name
            ? '[ ' + props.data?.name + ' ]'
            : props.label
              ? '[ ' + props.label + ' ]'
              : 'x:' + mouseX + ' y:' + mouseY
        }}
      </h2>
      <img
        class="mt-3 max-h-52"
        :src="'project_images/' + props.data.ressourcespath + props.data.thumbnails[0]"
        v-if="props.data?.type === 'ProjectData' && props.data.thumbnails"
      />
      <div class="mt-3 flex h-5" v-if="props.data?.type === 'ProjectData' && props.data.tags">
        <TagComponent
          class="mr-1"
          v-if="props.data?.type === 'ProjectData' && props.data.date"
          :toShow="props.data.date"
        />
        <TagComponent
          class="mr-1"
          v-for="(tag, index) in props.data.tags"
          :key="index"
          :toShow="tag"
        />
      </div>
      <span
        class="mt-3 block"
        v-if="props.data?.description"
        v-html="props.data.description"
      ></span>
    </div>
  </div>
</template>

<style scoped></style>
