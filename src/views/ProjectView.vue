<script setup lang="ts">
import { selectorDeselect } from '@/stores/spaceStore'
import DraggableWindow from '@/components/DraggableWindow.vue'
import type { SpaceObject } from '@/assets/space/solarSystem/spaceObject'
import FullscreenableImage from '@/components/FullscreenableImage.vue'
import StackComponent from '@/components/StackComponent.vue'

import resolveProjectComponent from '@/composables/useProjectLayoutResolver'

//path to public images
import { path } from '@/composables/usePublicImagePath'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import ProjectEndLink from '../components/ProjectEndLink.vue'

const props = defineProps<{
  selectedObject: SpaceObject | null
}>()

const t = (key: string) => LocalTranslator.getLT(key)
</script>

<template>
  <DraggableWindow
    class="w-2/3 max-h-[80vh] flickAtStart"
    :onClose="selectorDeselect"
    :id="props.selectedObject?.data?.slug || ''"
    :display-name="props.selectedObject?.name"
    v-if="props.selectedObject != null"
    center-at-start
    dockable
    dissmissable
  >
    <template v-slot:title>
      <h2 class="doto-text text-xl text-white text-center content-center max-h-[20vh]">
        {{ props.selectedObject?.name }}
      </h2>
    </template>
    <div class="overflow-y-auto space-scrollbar max-h-[60vh]">
      <div class="content p-5">
        <div
          v-if="
            (props.selectedObject?.data?.techstack &&
              props.selectedObject?.data?.techstack.length > 0) ||
            (props.selectedObject?.data?.thumbnails &&
              props.selectedObject?.data?.thumbnails.length > 0) ||
            (props.selectedObject?.data?.libraries &&
              props.selectedObject?.data?.libraries.length > 0)
          "
          class="flex flex-col items-center flex-[1] min-w-0"
        >
          <div class="self-start" v-if="props.selectedObject?.data">
            <h2 class="title">{{ props.selectedObject.name }}</h2>
            <span class="block">{{ props.selectedObject.data.date }}</span>
          </div>

          <FullscreenableImage
            v-for="(thumbnail, index) in props.selectedObject?.data?.thumbnails"
            :key="index"
            :src="path() + thumbnail"
            :alt="'Portfolio thumnail' + thumbnail"
            class="project-image"
          />

          <div class="tech-stack self-start funnel-text w-full">
            <StackComponent
              v-if="props.selectedObject?.data?.techstack"
              :title="t('techStack')"
              :elements="props.selectedObject?.data?.techstack"
            />

            <StackComponent
              v-if="props.selectedObject?.data?.libraries"
              :title="t('library')"
              :elements="props.selectedObject?.data?.libraries"
            />
          </div>
        </div>

        <div class="flex-[5] min-w-0">
          <component
            v-if="
              props.selectedObject?.data?.displaytext &&
              props.selectedObject?.data?.displaytext[0] == '@' &&
              resolveProjectComponent(props.selectedObject?.data?.displaytext.slice(1))
            "
            :is="resolveProjectComponent(props.selectedObject?.data?.displaytext.slice(1))"
            :data="props.selectedObject.data"
          ></component>
          <span
            v-else
            v-html="props.selectedObject?.data?.displaytext"
            class="funnel-text text-white flickAtStart-2"
          >
          </span>
        </div>
      </div>
    </div>
    <div class="border-t-2 p-2 flex justify-end" v-if="props.selectedObject?.data?.endlinks">
      <ProjectEndLink
        v-for="(link, index) in props.selectedObject?.data?.endlinks"
        :key="index"
        :url="link.url"
        :thumbnail="link.thumbnail"
      />
    </div>
  </DraggableWindow>
</template>

<style scoped>
.content {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  align-items: flex-start;
}
.project-image {
  flex: 1;
  max-width: 300px;
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
}
.tech-stack {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  margin-top: 1rem;
}
</style>
