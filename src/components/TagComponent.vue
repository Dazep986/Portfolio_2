<script setup lang="ts">
const props = defineProps<{
  toShow: string
  onClick?: () => void
}>()
</script>

<template>
  <button class="tag" @click="props.onClick" :class="props.onClick ? '' : 'noClick'">
    <div v-if="props.toShow.split('.').length > 1">
      <img class="h-8" :src="`tags/${props.toShow}`" alt="" />
    </div>
    <div v-else class="doto-text text-sm text-white-800 px-2 py-1">
      {{ props.toShow }}
    </div>
  </button>
</template>

<style scoped>
.tag {
  border-radius: 0.5rem;
  border-width: 2px;
  display: block;
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  text-align: center;
}

.noClick {
  cursor: default;
}
</style>
