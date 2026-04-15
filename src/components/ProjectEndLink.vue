<script setup lang="ts">
const props = defineProps<{
  url: string
  thumbnail: string
}>()
</script>

<template>
  <a
    v-if="props.thumbnail.split('.').length > 1"
    class="space-button w-max p-2 bg-white rounded-md ml-2"
    style="display: flex; align-items: center"
    target="blank"
    :href="props.url"
  >
    <img style="width: 40px; height: 40px" :src="'link_images/' + props.thumbnail" class=""
  /></a>
  <a class="" v-else target="blank" :href="props.url">
    <button class="w-max p-2 h-full glass-effect ml-2 text-center block">
      {{ props.thumbnail }}
    </button>
  </a>
</template>
