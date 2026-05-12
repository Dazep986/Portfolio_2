<script setup lang="ts">
import { useWindowZIndexStore } from '@/stores/draggableWindowsStore'
import {
  showCookiesPopup,
  checkCookiesConsent,
  acceptCookies,
  rejectCookies,
} from '@/stores/globalStore'
import { onMounted, ref } from 'vue'
import { LocalTranslator } from '@/composables/UseLocalTranslator'

const t = (key: string) => LocalTranslator.getLT(key)

const props = defineProps<{
  onClose?: () => void
}>()

const accept = () => {
  acceptCookies()
  cookiesStatus.value = checkCookiesConsent()
  props.onClose?.()
}

const decline = () => {
  rejectCookies()
  cookiesStatus.value = checkCookiesConsent()
  props.onClose?.()
}

const cookiesStatus = ref<string>('prompt')
onMounted(() => {
  //localStorage.clear() // Clear localStorage for testing purposes
  cookiesStatus.value = checkCookiesConsent()
})
</script>

<template>
  <div
    class="bg-black doto-text text-gray-400 p-2 rounded-md text-center border border-x-8 text-sm font-black"
    v-if="!useWindowZIndexStore().isAnyWindowDocked && cookiesStatus === 'prompt'"
  >
    <span class="doto-text text-gray-300 text-sm">{{ t('cookiestitle') }}</span>
    <span
      class="block doto-text text-gray-400 bold-decorate text-xs mt-1"
      v-html="t('cookiesmessage')"
    ></span>
    <div class="flex gap-10 justify-center relative">
      <button class="block doto-text border rounded-md px-1 mt-2 text-white" v-on:click="accept">
        [ {{ t('accept') }} ]
      </button>
      <button
        class="block doto-text border rounded-md px-1 mt-2 text-gray-300"
        v-on:click="decline"
      >
        [ {{ t('deny') }} ]
      </button>
    </div>
    <button
      class="bottom-2 right-4 text-gray-400 border-gray-400 rounded-full border h-6 w-6 flex items-center justify-center font-black absolute"
      v-on:click="
        () => {
          showCookiesPopup = !showCookiesPopup
        }
      "
    >
      ?
    </button>
  </div>
</template>

<style scoped>
.bold-decorate :deep() b {
  font-weight: 900;
  color: rgb(217, 221, 228) /* #9ca3af */;
}
</style>
