<script setup lang="ts">
import { onMounted, ref, onBeforeUnmount, watch } from 'vue'
import { sketch } from '@/assets/space/sketch.js'
//import { sketch2 } from '@/assets/space/sketch2.js'
import FakeCode from '@/components/FakeCode.vue'
import DraggableWindow from '@/components/DraggableWindow.vue'
import TextWritter from '@/components/TextWritter.vue'
import mousePointer from '@/components/MousePointer.vue'
import { selectorUpdated, selector, resetStore, middleMouseclickAppened } from '@/stores/spaceStore'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import { useRandomToggle } from '@/composables/UseRandomToggle'
import DraggableImageGallery from '@/components/DraggableImageGallery.vue'
import { useP5Canvas } from '@/composables/UseP5Canvas'
import { useDevice, MediaQuery } from '@/composables/UseMediaQueries'
import ImageCarousel from '@/components/ImageCarousel.vue'
import { useWindowZIndexStore } from '@/stores/draggableWindowsStore'
import ContactForm from '@/components/ContactForm.vue'
import draggableWindowDocker from '@/components/DraggableWindowDocker.vue'
import ProjectView from '@/views/ProjectView.vue'
import NavMenu from '@/components/NavMenu.vue'
import ProjectsPagesViewer from '@/components/ProjectsPagesViewer.vue'
import PerformancePanel from '../components/PerformancePanel.vue'
import SunView from './SunView.vue'

const device = useDevice()

const canvasContainer = ref<HTMLDivElement | null>(null)
//const canvasContainer2 = ref<HTMLDivElement | null>(null)

const showInfoModal = ref(false)

const isActiveGlitch = useRandomToggle(500, 4000)

const selectedObject = ref(selector.selectedObject)
const preselectedObject = ref(selector.preselectedObject)

const showContactForm = ref(false)

const mouseTag = ref('')

const githubLink = import.meta.env.VITE_GITHUB_PATH as string

watch(selectorUpdated, () => {
  selectedObject.value = selector.selectedObject
  preselectedObject.value = selector.preselectedObject
})

//useP5Canvas(canvasContainer2, sketch2)
useP5Canvas(canvasContainer, sketch)

onMounted(() => {
  // Crée une instance p5 et l’attache au conteneur

  setTimeout(() => {
    showInfoModal.value = true
  }, 2000)
})

onBeforeUnmount(() => {
  resetStore()
})
</script>

<template>
  <main
    class="relative z-0 overflow-hidden h-full"
    :class="{ mobile: device.size < MediaQuery.sm }"
  >
    <div class="fixed block h-full w-full pointer-events-none left-0 right-0 top-0">
      <div class="grid-render w-full h-full fixed -z-10 flickAtStart-2"></div>
      <div class="grid-better w-full h-full fixed -z-10 flickAtStart-2"></div>
      <div class="grid-hide w-full h-full fixed -z-10 flickAtStart-2"></div>

      <div>
        <div ref="canvasContainer" class="flickAtStart-2"></div>
      </div>
      <div class="grid-compose w-full h-full fixed -z-10 flickAtStart-2"></div>
    </div>

    <div class="grid grid-cols-12 grid-rows-12 fixed left-0 top-0 w-full h-full">
      <div class="fixed top-20 right-20" v-if="device.size > MediaQuery.sm">
        <PerformancePanel> </PerformancePanel>
        <TextWritter
          datatext="C://SYSTEMS_FILES/IO/</br>/PORTFOLIO.EXE</br>///QUALITY PROFILED</br>--OPTIMIZED REDERING--"
          :showCursor="true"
          :timedelay="1"
          :speed="50"
          class="text-left text-white font-bold text-sm mb-2 mx-auto"
        ></TextWritter>
      </div>

      <NavMenu />

      <div class="fixed bottom-16 left-16 flex" v-if="device.size > MediaQuery.sm">
        <button
          class="contact-button min-w-[150px] min-h-[50px] text-lg doto-text uppercase"
          :class="{ calltoaction: isActiveGlitch }"
          @click="showContactForm = !showContactForm"
        >
          {{ LocalTranslator.getLT('contactbutton') }}
        </button>
        <a
          :href="githubLink + 'Portfolio_2'"
          target="_blank"
          @mouseover="mouseTag = LocalTranslator.getLT('showcode')"
          @mouseleave="mouseTag = ''"
          class="space-button min-h-[50px] block text-lg doto-text uppercase ml-5 p-2"
        >
          &lt;/&gt;
        </a>
      </div>

      <FakeCode
        v-if="device.size > MediaQuery.sm"
        class="z-2 pointer-events-none p-10 col-start-1 col-end-4 row-start-8 row-end-12"
        :nbOfLines="7"
        :speed="15"
      ></FakeCode>

      <div
        v-if="!middleMouseclickAppened && device.size > MediaQuery.sm"
        class="col-start-6 col-end-8 row-start-11 row-end-13"
      >
        <div class="scroll-downs">
          <div class="mousey">
            <div class="scroller"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="fixed top-0 left-0 bg-black w-2/6 h-1/4 blur-3xl"></div>
    <div
      class="flex flex-col pl-[5%] pt-[5vh] z-3 absolute"
      :class="{ mobiletitleblock: device.size < MediaQuery.sm }"
    >
      <h1
        class="title m-auto md:m-0 w-max md:w-max"
        :class="{ glitch: isActiveGlitch, mobile: device.size < MediaQuery.sm }"
        data-text="Allan Pinot"
        ref="name"
      >
        Allan Pinot
      </h1>
      <span
        class="doto-text md:text-xl text-white"
        :class="{ dotoglitch: isActiveGlitch }"
        :data-text="LocalTranslator.getLT('secondarytitle')"
        >[ {{ LocalTranslator.getLT('secondarytitle') }} ]</span
      >
    </div>

    <!-- Image draggable windows -->
    <DraggableImageGallery
      v-if="selectedObject != null && selectedObject.data?.type === 'ProjectData'"
      :images="selectedObject.data.images || []"
      :path="selectedObject.data.ressourcespath || ''"
      class="flickAtStart draggable-image-gallery"
      dissmissable
    ></DraggableImageGallery>

    <DraggableWindow
      id="carousel"
      v-if="
        selectedObject?.data?.type === 'ProjectData' &&
        selectedObject.data.carousel &&
        selectedObject.data.ressourcespath &&
        selectedObject.data.carousel.length > 0
      "
      :display-name="LocalTranslator.getLT('carouselview')"
      class="flickAtStart-3"
      docked
      :fixed="device.size < MediaQuery.sm"
      :dissmissable="device.size > MediaQuery.sm"
      dockable
      fullscreenOnMobile
    >
      <template v-slot:title
        ><h2 class="doto-text text-xl text-white text-center content-center h-1/6">
          [ {{ LocalTranslator.getLT('carouselview') }} ]
        </h2></template
      >
      <div class="p-5">
        <ImageCarousel
          :images="selectedObject.data.carousel"
          :path="selectedObject.data.ressourcespath"
        >
        </ImageCarousel>
      </div>
    </DraggableWindow>

    <ProjectView
      :selectedObject="selectedObject"
      :data="selectedObject.data"
      v-if="selectedObject?.data?.type === 'ProjectData'"
    ></ProjectView>
    <SunView
      :selectedObject="selectedObject"
      :data="selectedObject.data"
      v-if="selectedObject?.data?.type === 'CategoryData'"
    ></SunView>
    <ProjectsPagesViewer
      v-if="selectedObject?.data?.type === 'ProjectData'"
      :data="selectedObject.data"
    />

    <DraggableWindow
      v-if="showInfoModal"
      class="flickAtStart menu"
      style="min-width: 200px; max-width: 800px"
      :onClose="() => (showInfoModal = false)"
      :display-name="LocalTranslator.getLT('welcomewindowtitle')"
      center-at-start
      id="menu"
    >
      <template v-slot:title>
        <h2 class="doto-text text-xl text-white text-center content-center h-1/6">
          [ {{ LocalTranslator.getLT('welcomewindowtitle') }} ]
        </h2>
      </template>

      <div class="p-5">
        <TextWritter
          class="pointer-events-none max-h-[200px] mb-4"
          :datatext="LocalTranslator.getLT('welcomewindowtext_01')"
          :showCursor="false"
          :timedelay="500"
        ></TextWritter>
        <div class="md:grid xl:grid-cols-2 items-center">
          <div class="col-span-1 border rounded-md mr-5 min-w-0 flickAtStart-2">
            <div class="text-black bg-white rounded-md w-min p-1 m-2">
              {{ LocalTranslator.getLT('concept') }}
            </div>
            <TextWritter
              class="pointer-events-none max-h-[200px] m-2"
              :datatext="LocalTranslator.getLT('welcomewindowtext_02')"
              :showCursor="false"
              :timedelay="1000"
            ></TextWritter>
          </div>
          <div class="flex flex-row items-center mx-auto w-full justify-center flickAtStart-3">
            <div class="p-1 rounded-md border-2">
              <div class="p-2 border-b-8 rounded-md min-w-min text-center md:min-w-max">
                {{ LocalTranslator.getLT('centerofinterest') }}
              </div>
            </div>
            <img
              class="max-w-80 min-w-0 flex-grow"
              src="/ui/System_explain.svg"
              alt="System explanation"
            />
            <div class="p-1 rounded-md border-2 self-end">
              <div class="p-2 border-b-8 rounded-md min-w-min text-center md:min-w-max">
                {{ LocalTranslator.getLT('project') }}
              </div>
            </div>
          </div>
        </div>
        <div class="rounded-md border mt-5 flickAtStart-2">
          <div
            v-if="device.size > MediaQuery.xs"
            class="text-black bg-white rounded-md w-min p-1 m-2"
          >
            {{ LocalTranslator.getLT('navigation') }}
          </div>
          <div v-else class="text-black bg-red-300 rounded-md w-min p-1 m-2">
            {{ LocalTranslator.getLT('warning') }}
          </div>
          <TextWritter
            class="pointer-events-none max-h-[200px] m-2"
            :datatext="LocalTranslator.getLT('welcomewindowtext_03')"
            :showCursor="false"
            :timedelay="1500"
            v-if="device.size > MediaQuery.xs"
          ></TextWritter>
          <TextWritter
            class="pointer-events-none max-h-[200px] m-2"
            :datatext="LocalTranslator.getLT('welcomewindowtext_04')"
            :showCursor="true"
            :timedelay="2000"
            v-if="device.size > MediaQuery.xs"
          ></TextWritter>
          <TextWritter
            class="pointer-events-none max-h-[200px] m-2 mt-4"
            :datatext="LocalTranslator.getLT('welcomewindowtext_05')"
            :showCursor="false"
            :timedelay="1500"
            v-if="device.size < MediaQuery.sm"
          ></TextWritter>
        </div>
      </div>
    </DraggableWindow>

    <div class="selectors" v-if="device.size > MediaQuery.sm"></div>

    <contactForm
      v-if="showContactForm"
      :onClose="
        () => {
          showContactForm = !showContactForm
        }
      "
    ></contactForm>

    <!-- Mouse pointer element -->
    <mousePointer
      style="z-index: 10000"
      v-if="device.size > MediaQuery.sm"
      :label="mouseTag != '' ? mouseTag : null"
      :data="preselectedObject?.data"
    ></mousePointer>
    <div v-if="device.size > MediaQuery.sm" class="frame-cutout cutout-left"></div>
    <div v-if="device.size > MediaQuery.sm" class="frame-cutout cutout-right"></div>
    <div class="frame-cutout cutout-top"></div>
    <div class="notification" v-if="device.size > MediaQuery.sm">
      <div class="cutout-bottom text-center orbitron-text text-xl font-black">DOCK</div>
      <div
        class="notification-container"
        :class="{ show: useWindowZIndexStore().isAnyWindowDocked }"
      >
        <draggableWindowDocker class="space-scrollbar" />
      </div>
    </div>
    <div class="w-full h-full absolute frame-box top-0 left-0"></div>
    <div class="cornerTL"></div>
    <div class="cornerTR"></div>
    <div class="cornerBL"></div>
    <div class="cornerBR"></div>
  </main>
</template>

<style scoped>
main {
  background-color: black;
  width: 100vw;
  height: 100dvh;
  display: block;
}
html,
body {
  height: 100%;
  overflow: hidden;
}
.mobile .fixed {
  position: absolute;
}
.title {
  color: white;
  font-size: 4rem;
  font-family: 'Orbitron', sans-serif;
  font-optical-sizing: auto;
  font-weight: 600;
  font-style: normal;
}
.mobile.title {
  font-size: 3rem;
}
.mobiletitleblock {
  padding-left: 0;
  text-align: center;
  width: 100%;
}

.full-svg {
  width: 100%;
  height: 100%;
}

.selectors {
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  pointer-events: none;
}
.selectors::before {
  width: 4vw;
  height: 4vw;
  top: 30px;
  right: 30px;
  content: '';
  position: absolute;
  border-top: white solid 2px;
  border-right: white solid 2px;
}
.selectors::after {
  width: 4vw;
  height: 4vw;
  bottom: 30px;
  left: 30px;
  content: '';
  position: absolute;
  border-bottom: white solid 2px;
  border-left: white solid 2px;
}

.grid-render {
  background-size: 40px 40px;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  transform: perspective(1000px) rotateX(45deg) translateZ(200px);
}

.grid-better {
  transform: perspective(1000px) rotateX(45deg) translateZ(200px);
  background-size: 40px 40px;
  background-image: radial-gradient(rgba(255, 255, 255, 0.055) 2px, transparent 0);
  background-position: -19.5px -19.5px;
}
.grid-hide {
  background-color: black;
  border-radius: 60%;
  width: 50%;
  height: 50%;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  filter: blur(100px);
}
.grid-compose {
  border-color: rgb(0, 0, 0);
  border-width: 200px;
  top: 0;
  left: 0;
  filter: blur(50px);
}

.s1 {
  fill: none;
  stroke: #ffffff;
  stroke-width: 3;
  stroke-miterlimit: 10;
  stroke-dasharray: 1500 500;
  animation: dash-rotate 40s linear infinite;
}

@keyframes dash-rotate {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -2000;
  }
}

@media (max-width: 640px) {
  .menu {
    width: 90%;
  }
}

.glow {
  box-shadow:
    0px 0px 10px 3px rgba(255, 255, 255, 0.35),
    inset 0px 0px 10px 3px rgba(255, 255, 255, 0.35);
}
button:hover {
  box-shadow: 0px 0px 10px 3px rgba(255, 255, 255, 0.11);
}

.inside-glow {
  box-shadow: inset 0px 0px 10px 3px rgba(255, 255, 255, 0.35);
}

.frame-box {
  border: 10px solid white;
  padding: 20px;
  pointer-events: none;
}
.frame-cutout {
  background-color: white;
  position: absolute;
}
.cutout-left {
  background: url('/public/ui/frame_border_Left.svg') no-repeat center center;
  top: 50%;
  left: 0;
  height: 40%;
  width: 30px;
  transform: translate(0, -50%);
}
.cutout-right {
  background: url('/public/ui/frame_border_Right.svg') no-repeat center center;
  top: 50%;
  right: 0;
  height: 40%;
  width: 30px;
  transform: translate(0, -50%);
}
.cutout-top {
  background: url('/public/ui/frame_border_Top.svg') no-repeat center center;
  top: 0%;
  left: 50%;
  height: 30px;
  width: 40%;
  transform: translate(-50%, 0);
}
.mobile .cutout-top {
  background: url('/public/ui/frame_border_Top.svg') no-repeat center center / 100% 40%;
}

.cutout-bottom {
  background: url('/public/ui/frame_border_Bottom.svg') no-repeat center center;
  background-size: contain;
  width: 40vw;
  align-self: center;
}
.notification {
  position: absolute;
  width: 40vw;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.notification-container {
  width: 100%;
  transition: all 0.5s 1s ease;
  max-height: 0;
  overflow: hidden;
}
.show {
  max-height: 500px; /* Hauteur maximale estimée du contenu */
}
.show:before {
  border-radius: 100px 100px 0px 0px;
  z-index: -1;
  left: -10%;
  bottom: -50%;
  position: absolute;
  display: block;
  content: '';
  width: 120%;
  height: 120%;
  background-color: #ffffffee;
  filter: blur(150px);
  opacity: 0;
  animation: flash 0.5s linear 1s 1;
}

@keyframes flash {
  0% {
    opacity: 0%;
  }
  50% {
    opacity: 100%;
  }
  100% {
    opacity: 0%;
  }
}

.cornerTL {
  background: url('/public/ui/corner_border_LT.svg') no-repeat center center;
  background-size: cover;
  top: 10px;
  left: 10px;
  height: 20px;
  width: 20px;
  position: absolute;
}
.cornerTR {
  background: url('/public/ui/corner_border_RT.svg') no-repeat center center;
  background-size: cover;
  top: 10px;
  right: 10px;
  height: 20px;
  width: 20px;
  position: absolute;
}
.cornerBL {
  background: url('/public/ui/corner_border_LB.svg') no-repeat center center;
  background-size: cover;
  bottom: 10px;
  left: 10px;
  height: 20px;
  width: 20px;
  position: absolute;
}
.cornerBR {
  background: url('/public/ui/corner_border_RB.svg') no-repeat center center;
  background-size: cover;
  bottom: 10px;
  right: 10px;
  height: 20px;
  width: 20px;
  position: absolute;
}

.contact-button {
  -webkit-clip-path: polygon(12% 0, 100% 0, 100% 67%, 84% 100%, 0 100%, 0 35%);
  clip-path: polygon(12% 0, 100% 0, 100% 67%, 88% 100%, 0 100%, 0 35%);
  background: white;
  color: black;
  border: none;
  transition: all 200ms;
  position: relative;
}
.calltoaction {
  animation: pulse 5s 0s ease-in-out infinite;
}

@keyframes pulse {
  0% {
    transform: skew(40deg);
  }
  1% {
    transform: skew(-15deg);
    opacity: 1;
  }
  2% {
    transform: skew(0deg);
    opacity: 0;
  }
  2.5% {
    opacity: 1;
  }
  3% {
    opacity: 0;
  }
  4% {
    opacity: 1;
  }

  6% {
    opacity: 0;
    transform: skew(0deg);
  }
  6.5% {
    opacity: 1;
    transform: skew(40deg);
  }
  7% {
    opacity: 0;
  }
  8.5% {
    opacity: 1;
    transform: skew(-20deg);
  }
  9% {
    transform: skew(0deg);
  }

  35.5% {
    opacity: 1;
  }
  36% {
    opacity: 0;
    transform: skew(0deg);
  }
  36.5% {
    opacity: 1;
    transform: skew(40deg);
  }
  37% {
    opacity: 0;
  }
  38.5% {
    opacity: 1;
    transform: skew(-20deg);
  }
  39% {
    transform: skew(0deg);
  }
}

.contact-button::before,
.contact-button::after {
  width: 10px;
  height: 10px;
  content: '';
  position: absolute;
  transition: all 200ms;
}
.contact-button::before {
  top: 5px;
  right: 5px;
  border-top: black solid 2px;
  border-right: black solid 2px;
}
.contact-button::after {
  bottom: 5px;
  left: 5px;
  border-bottom: black solid 2px;
  border-left: black solid 2px;
}

.contact-button:hover::before {
  width: 20px;
  height: 20px;
  top: 1px;
  right: 1px;
  border-top: black solid 2px;
  border-right: black solid 2px;
}
.contact-button:hover::after {
  width: 20px;
  height: 20px;
  bottom: 1px;
  left: 1px;

  border-bottom: black solid 2px;
  border-left: black solid 2px;
}

.sci-fi {
  border-image: linear-gradient(90deg, #ffffff00 0%, #ffffff00 80%, #ffffffff 81%, #ffffffff 100%) 1;
}
</style>
