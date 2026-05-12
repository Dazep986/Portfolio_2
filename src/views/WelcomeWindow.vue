<script setup lang="ts">
import DraggableWindow from '@/components/DraggableWindow.vue'
import TextWritter from '@/components/elements/TextWritter.vue'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import { MediaQuery, useDevice } from '@/composables/UseMediaQueries'

const device = useDevice()

const props = defineProps<{
  onClose: () => void
}>()
</script>

<template>
  <DraggableWindow
    class="flickAtStart menu"
    style="min-width: 200px; max-width: 800px"
    :onClose="props.onClose"
    :display-name="LocalTranslator.getLT('welcomewindowtitle')"
    center-at-start
    fullscreenable
    id="welcome"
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
</template>
