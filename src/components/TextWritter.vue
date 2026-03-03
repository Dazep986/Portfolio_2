<script setup lang="ts">
import { onBeforeUnmount, ref, watchEffect } from 'vue'

const code = ref('')
const props = defineProps<{
  datatext: string
  showCursor: boolean | null | undefined
  timedelay?: number
  nbOfLines?: number
  speed?: number
}>()

let codeText =
  props.datatext != null && props.datatext != undefined && props.datatext != ''
    ? props.datatext
    : `Nothing to show here... :(`
const nbOfLinesToShow = props.nbOfLines ?? 20
const speed = props.speed ?? 5

let cursorinterval: number
let typingInterval: number

onBeforeUnmount(() => {
  clearInterval(typingInterval)
  clearInterval(cursorinterval)
})

watchEffect(() => {
  if (props.datatext == null || props.datatext == undefined || props.datatext == '') {
    code.value = `Nothing to show here... :(`
  } else {
    const timedelay = props.timedelay || 0

    codeText = props.datatext || 'Nothing to show here... :('

    clearInterval(typingInterval)
    clearInterval(cursorinterval)

    setTimeout(() => {
      readText()
    }, timedelay)
  }
})

function readText() {
  let index = 0
  let toShow = ''
  let showCursor = false
  code.value = ''

  typingInterval = setInterval(() => {
    if (code.value.split('\n').length > nbOfLinesToShow) {
      toShow = toShow.split('\n').slice(1).join('\n')
      code.value = toShow
    }
    if (code.value.length > codeText.length && props.showCursor == true) {
      cursorinterval = setInterval(() => {
        const blink = showCursor ? '▮' : ''
        code.value = toShow + blink
        showCursor = !showCursor
      }, 500)
      clearInterval(typingInterval)
    } else {
      // See if current char is start of a tag, so it skips it
      if (codeText.charAt(index) === '<') {
        const tagEnd = codeText.indexOf('>', index)
        toShow += codeText.substring(index, tagEnd + 1)
        index = tagEnd + 1
      } else {
        toShow += codeText.charAt(index)
        index++
      }
      code.value = props.showCursor ? toShow + '▮' : toShow
    }
  }, speed)
}
</script>

<template>
  <div class="codeSample pointer-events-none doto-text max-w-max text" v-html="code"></div>
</template>

<style scoped>
.codeSample {
  /*padding: 200px 200px 0px 100px;*/
  color: rgb(255, 255, 255) !important;
}
.text {
  white-space: pre-line;
}
</style>
