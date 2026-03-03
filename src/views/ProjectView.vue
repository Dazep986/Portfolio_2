<script setup lang="ts">
import { selectorDeselect } from '@/stores/spaceStore'
import DraggableWindow from '@/components/DraggableWindow.vue'
import TextWritter from '@/components/TextWritter.vue'
import type { SpaceObject } from '@/assets/space/solarSystem/spaceObject'
import TagComponent from '@/components/TagComponent.vue'
import type { Component } from 'vue'

import PlantGeneratorLayout from '@/components/projectPages/PlantGeneratorLayout.vue'
import DvdCollectionAppLayout from '@/components/projectPages/DvdCollectionAppLayout.vue'

const projectComponents: Record<string, Component> = {
  PlantGeneratorLayout,
  DvdCollectionAppLayout,
}

const resolveProjectComponent = (name?: string): Component | null => {
  if (!name) return null
  return projectComponents[name] ?? null
}

defineProps<{
  selectedObject: SpaceObject | null
}>()
</script>

<template>
  <DraggableWindow
    class="w-2/3 max-h-[80vh] flickAtStart"
    :onClose="selectorDeselect"
    :id="selectedObject?.data?.slug || ''"
    :display-name="selectedObject?.name"
    v-if="selectedObject != null"
    center-at-start
    dockable
  >
    <template v-slot:title>
      <h2 class="doto-text text-xl text-white text-center content-center max-h-[20vh]">
        {{ selectedObject?.name }}
      </h2>
    </template>
    <div class="overflow-y-auto space-scrollbar max-h-[60vh]">
      <div class="flex flex-wrap gap-2 m-4">
        <TagComponent
          v-for="(tag, index) in selectedObject?.data?.tags || []"
          :key="index"
          :toShow="tag"
        >
        </TagComponent>
      </div>

      <TextWritter
        class="funnel-text pointer-events-none ml-4 max-h-[200px]:"
        :datatext="selectedObject?.data?.description || ''"
        :showCursor="false"
        v-if="selectedObject?.data?.description"
      ></TextWritter>

      <component
        v-if="
          selectedObject?.data?.displaytext &&
          selectedObject?.data?.displaytext[0] == '@' &&
          resolveProjectComponent(selectedObject?.data?.displaytext.slice(1))
        "
        :is="resolveProjectComponent(selectedObject?.data?.displaytext.slice(1))"
      ></component>
      <span
        v-else
        v-html="selectedObject?.data?.displaytext"
        class="funnel-text text-white flickAtStart-2"
      >
      </span>
      <!--<DraggableWindowDocker class="space-scrollbar flickAtStart" />-->
    </div>
  </DraggableWindow>
</template>
