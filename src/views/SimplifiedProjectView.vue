<script setup lang="ts">
import { selectorDeselect } from '@/stores/spaceStore'
import { useProjectStore } from '@/stores/projectStore'
import DraggableWindow from '@/components/DraggableWindow.vue'
import FullscreenableImage from '@/components/elements/FullscreenableImage.vue'
import StackComponent from '@/components/StackComponent.vue'
import { useDevice, MediaQuery } from '@/composables/UseMediaQueries'
import ProjectEndLink from '../components/elements/ProjectEndLink.vue'
import { ref, watchEffect, watch, type Component } from 'vue'
import resolveProjectComponent from '@/composables/UseProjectLayoutResolver'

//path to public images
import { path } from '@/composables/UsePublicImagePath'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import { type ProjectData } from '@/types/objectData'

const props = defineProps<{
  data: ProjectData
  fullscreen?: boolean
}>()

const t = (key: string) => LocalTranslator.getLT(key)
const device = useDevice()

const currentIndex = ref(0)

const getPageFromIndex = (index: number) => {
  const index2 = index - 1
  if (index === 0) {
    return props.data.displaytext
  } else if (props.data.pages && props.data.pages[index2]) {
    return props.data.pages[index2].content
  }
  console.warn(`Page not found at index ${index} while building component`)
  return undefined
}

let currentPage = undefined
let currentComponent: string | Component | undefined
watchEffect(() => {
  currentPage = getPageFromIndex(currentIndex.value)
  currentComponent = currentPage ? resolveProjectComponent(currentPage.slice(1)) : undefined
})

watch(
  () => props.data.slug,
  () => {
    currentIndex.value = 0
  },
)

const getIndexForSubpages = (index: number) => {
  if (index <= 0) return undefined
  return index - 1
}
</script>

<template>
  <DraggableWindow
    class="w-2/3 max-h-[80vh] h-[600px] window flickAtStart"
    :class="{ sm: device.size < MediaQuery.sm, md: device.size < MediaQuery.md }"
    :onClose="
      () => {
        useProjectStore().selectProject()
        selectorDeselect()
      }
    "
    :id="data.slug"
    :display-name="props.data.name"
    :fullscreen="props.fullscreen"
  >
    <template v-slot:title>
      <h2
        class="doto-text text-xl text-white text-center content-center max-h-[20vh]"
        :class="{ menuplace: device.size < MediaQuery.md }"
      >
        {{ props.data.name }}
      </h2>
    </template>
    <div class="view">
      <div class="content p-5">
        <div
          v-if="
            (props.data.techstack && props.data.techstack.length > 0) ||
            (props.data.thumbnails && props.data.thumbnails.length > 0) ||
            (props.data.libraries && props.data.libraries.length > 0)
          "
          class="flex flex-col items-center flex-[1] min-w-0 min-height-0 md:border-b-0 md:w-auto md:px-0 md:pb-0 border-b-2 w-full px-[5%] pb-10"
        >
          <div class="self-start" v-if="props.data">
            <h2 class="title">{{ props.data.name }}</h2>
            <span class="block">{{ props.data.date }}</span>
          </div>

          <FullscreenableImage
            v-for="(thumbnail, index) in props.data.thumbnails"
            :key="index"
            :src="path() + thumbnail"
            :alt="'Portfolio thumnail' + thumbnail"
            class="project-image"
          />

          <div class="tech-stack self-start funnel-text w-full">
            <StackComponent
              v-if="props.data.techstack"
              :title="t('techStack')"
              :elements="props.data.techstack"
            />

            <StackComponent
              v-if="props.data.libraries"
              :title="t('library')"
              :elements="props.data.libraries"
            />
          </div>
        </div>

        <div class="flex-[5] min-w-0 min-height-0">
          <component
            v-if="
              typeof props.data.displaytext === 'string' &&
              props.data.displaytext[0] == '@' &&
              currentComponent
            "
            :is="currentComponent"
            :data="props.data"
            :pageindex="getIndexForSubpages(currentIndex)"
          ></component>
          <span
            v-else
            v-html="props.data.displaytext"
            class="funnel-text text-white flickAtStart-2"
          >
          </span>
        </div>
      </div>
    </div>
    <template v-slot:footer>
      <div class="flex flex-col">
        <div
          class="border-t-2 p-1 h-full items-center my-auto flex flex-row w-full justify-between"
        >
          <div class="flex justify-self-end opacity-0" v-if="device.size > MediaQuery.md">
            <ProjectEndLink
              class="min-width: 0"
              v-for="(link, index) in props.data.endlinks"
              :key="index"
              :url="link.url"
              :thumbnail="link.thumbnail"
              :isDownload="link.isDownload"
            />
          </div>
          <div v-else></div>
          <div
            class="w-max space-scrollbar"
            :class="{ mobilemenu: device.size < MediaQuery.md }"
            v-if="props.data.pages"
          >
            <button
              v-on:click="currentIndex = 0"
              class="rounded border-2 ml-30 md:mx-5 border-white p-2"
              :class="{ selected: currentIndex === 0 }"
            >
              {{ t('mainpage') }}
            </button>
            <button
              class="rounded border-2 ml-30 md:mx-5 border-white p-2"
              v-for="(page, index) in props.data.pages"
              :key="page.slug"
              v-on:click="currentIndex = index + 1"
              :class="{ selected: currentIndex === index + 1 }"
            >
              {{ page.title }}
            </button>
          </div>
          <div class="flex justify-self-end">
            <ProjectEndLink
              class="min-width: 0"
              v-for="(link, index) in props.data.endlinks"
              :key="index"
              :url="link.url"
              :thumbnail="link.thumbnail"
              :isDownload="link.isDownload"
            />
          </div>
        </div>
      </div>
    </template>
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

.sm h2 {
  height: unset;
  max-height: unset;
}
.md .content {
  flex-direction: column;
  align-items: center;
}

.selected {
  background-color: white;
  color: black;
}
.menuplace {
  margin-left: 3.5rem;
}
.mobilemenu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  overflow: auto;
  max-height: 10dvh;
  width: 50%;
}
</style>
