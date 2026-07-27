<script setup lang="ts">
import { computed, provide } from 'vue'

const props = withDefaults(
  defineProps<{
    width?: number
  }>(),
  {
    width: 0,
  },
)

const emit = defineEmits<{
  layoutChange: []
  dragStart: [item: any]
  dragEnd: [item: any]
  drag: [item: any, x: number, y: number]
  resizeStart: [item: any]
  resizeEnd: [item: any]
  resize: [item: any, w: number, h: number]
  dropDragOver: [item: any, x: number, y: number]
}>()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
provide('layoutEmit', emit)

const containerStyle = computed(() => {
  if (props.width) {
    return { width: `${props.width}px` }
  }
  return {}
})
</script>

<template>
  <div class="vlab-layout" :style="containerStyle">
    <slot />
  </div>
</template>

<style>
.vlab-layout {
  position: relative;
  width: 100%;
  min-height: 100px;
  box-sizing: border-box;
}
</style>
