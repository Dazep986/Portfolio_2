<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useProjectStore } from '@/stores/projectStore'
import data from '@/assets/json/projectsData.json'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import type { CategoryData, RawData, TypedData } from '@/types/objectData'
import dataLoader, { enrichData } from '@/assets/space/DataLoader'
import SimplifiedProjectView from './SimplifiedProjectView.vue'
import ContactForm from '@/components/ContactForm.vue'
import { useDevice, MediaQuery } from '@/composables/UseMediaQueries'

const local = LocalTranslator.locale
const trads: TypedData = enrichData(data as RawData)
const localData: CategoryData[] | undefined = trads[local]?.categories

const projectStore = useProjectStore()
const device = useDevice()

onMounted(() => {
  const dataLoaderInstance = new dataLoader()
  dataLoaderInstance.loadData()
  projectStore.resolveProjectFromQuery()
})

//quick fix for return
watch(projectStore.resolveProjectFromQuery, () => {})

const showContactForm = ref<boolean>(false)
const githubLink = import.meta.env.VITE_GITHUB_PATH as string

const showMenu = ref<boolean>(true)
</script>

<template>
  <div class="flex h-[100dvh] w-full">
    <!-- Burger Menu -->
    <div
      class="border p-2 w-10 h-10 flex flex-col justify-between absolute z-20 top-[calc(5%-2.5rem/2)] left-5"
      v-on:click="showMenu = !showMenu"
      v-if="device.size < MediaQuery.md"
    >
      <div class="w-full h-1/6 bg-white rounded-sm"></div>
      <div class="w-full h-1/6 bg-white rounded-sm"></div>
      <div class="w-full h-1/6 bg-white rounded-sm"></div>
    </div>
    <!-- Menu Pannel -->
    <div
      class="glass-effect h-full left-0 p-10 md:w-auto w-full z-10 bg-black transition-all flex flex-col"
      :class="{ hidemenu: !showMenu, mobilemenu: device.size < MediaQuery.md }"
    >
      <div class="flex-[1]">
        <h1
          class="title m-auto md:m-0 w-max md:w-max text-white"
          data-text="Allan Pinot"
          ref="name"
        >
          Allan Pinot
        </h1>
        <span
          class="doto-text md:text-sm text-white mb-10 block"
          :data-text="LocalTranslator.getLT('secondarytitle')"
          >{{ LocalTranslator.getLT('secondarytitle') }}</span
        >
      </div>
      <div class="overflow-auto space-scrollbar flex-[5]">
        <div v-for="(category, index) in localData" :key="index" class="mt-5">
          <a class="text-white block mb-4 orbitron-text">{{ category?.name }}</a>
          <div v-for="(project, index) in category.projects" :key="index">
            <a
              v-on:click="
                () => {
                  projectStore.selectProject(category.slug, project.slug)
                  if (device.size < MediaQuery.md) showMenu = false
                }
              "
              class="text-white ml-4 funnel-text cursor-pointer"
              >{{ project?.name }}</a
            >
          </div>
        </div>
      </div>
      <div class="flex mt-10 mb-2">
        <button
          class="space-button min-h-[50px] w-full text-md doto-text uppercase p-2 inline-block"
          @click="
            () => {
              $router.push({ name: 'home', query: $router.currentRoute.value.query })
            }
          "
        >
          {{ LocalTranslator.getLT('backtowebsite') }}
        </button>
        <a
          :href="githubLink + 'Portfolio_2'"
          target="_blank"
          class="space-button min-h-[50px] block text-lg doto-text uppercase ml-5 p-2 w-max h-full"
        >
          &lt;/&gt;
        </a>
      </div>
      <button
        class="contact-button min-w-[150px] w-full min-h-[50px] text-lg doto-text uppercase"
        @click="showContactForm = !showContactForm"
      >
        {{ LocalTranslator.getLT('contactbutton') }}
      </button>
    </div>
    <div class="w-full h-full glass-effect overflow-hidden">
      <SimplifiedProjectView
        fullscreen
        :hidetitle="true"
        v-if="projectStore?.selectedData?.type === 'ProjectData'"
        :data="projectStore.selectedData"
      >
      </SimplifiedProjectView>
    </div>
  </div>
  <contactForm
    v-if="showContactForm"
    :onClose="
      () => {
        showContactForm = !showContactForm
      }
    "
  ></contactForm>
</template>

<style scoped>
.hidemenu {
  left: -100%;
}
.mobilemenu {
  position: absolute;
}
</style>
