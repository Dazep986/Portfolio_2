<script setup lang="ts">
import { systemsRef, p5Ready, selectedSystemRef } from '@/stores/spaceStore'
import { useDevice, MediaQuery } from '@/composables/UseMediaQueries'
import { useWindowZIndexStore } from '@/stores/draggableWindowsStore'
import draggableWindowDocker from '@/components/DraggableWindowDocker.vue'
import { LocalTranslator } from '@/composables/UseLocalTranslator'

const t = (key: string) => LocalTranslator.getLT(key)

const device = useDevice()
</script>

<template>
  <div>
    <div :class="{ mobile: device.size < MediaQuery.sm }" class="fixed bottom-10 right-20">
      <div v-if="device.size > MediaQuery.xs" class="frame-cutout cutout-right"></div>
      <div v-if="device.size > MediaQuery.xs" class="frame-cutout cutout-left"></div>
      <draggableWindowDocker
        v-if="device.size <= MediaQuery.xs"
        class="space-scrollbar"
      ></draggableWindowDocker>
      <div
        v-if="!useWindowZIndexStore().isAnyWindowDocked || device.size > MediaQuery.xs"
        id="menu"
        class="w-72 p-4 glass-effect relative"
      >
        <h3
          class="doto-text text-xl text-white text-center content-center h-1/6"
          :data-text="t('projectsmenutitle')"
        >
          [ {{ t('projectsmenutitle') }} ]
        </h3>

        <div class="flex flex-col w-full h-5/6 gap-2 p-4" v-if="p5Ready">
          <button
            v-for="(system, index) in systemsRef"
            :key="index"
            class="doto-text text-white w-full h-full glass-effect px-6 py-2"
            v-on:click="() => (selectedSystemRef = system)"
            :class="{
              selectedButton: system === selectedSystemRef,
            }"
            :style="{
              background: `linear-gradient(
              145deg,
              ${system.colorPalette[0]?.trimEnd() + '20' || '#ffffff80'},
              ${system.colorPalette[0]?.trimEnd() + '00' || '#ffffff00'},
              ${system.colorPalette[0]?.trimEnd() + '00' || '#ffffff00'},
              ${system.colorPalette[0]?.trimEnd() + '20' || '#ffffff80'}
              )`,
              borderImage: `linear-gradient(
                145deg,
                ${system.colorPalette[0]?.trimEnd() + 'aa'},
                ${system.colorPalette[0]?.trimEnd() + '00' || '#ffffff1a'},
                ${system.colorPalette[0]?.trimEnd() + '00' || '#ffffff42'},
                ${system.colorPalette[0]?.trimEnd() + 'aa'}
                ) 1`,
            }"
            :data-text="system.name"
          >
            {{ system.name }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
button:hover {
  box-shadow: 0px 0px 10px 3px rgba(255, 255, 255, 0.11);
}

.frame-cutout {
  background-color: white;
  width: 10px;
  position: absolute;
  top: 0;
  bottom: 0;
}
.cutout-left {
  background: url('/public/ui/frame_border_Left.svg') no-repeat center center;
  background-size: cover;
  right: -10px;
}
.cutout-right {
  background: url('/public/ui/frame_border_Right.svg') no-repeat center center;
  background-size: cover;
  left: -10px;
}

.mobile {
  display: absolute;
  width: 100%;
  left: 0;
  bottom: 0;
}
.mobile > #menu {
  overflow-y: auto;
  width: 100%;
}
.mobile > #menu > div > button {
  padding: 0.5rem;
}
</style>
