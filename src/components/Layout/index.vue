<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { computed, provide } from 'vue'

const props = withDefaults(
  defineProps<{
    width?: number
    style?: CSSProperties
  }>(),
  {
    width: 0,
  },
)

const emit = defineEmits<{
  dragStart: [item: any]
  dragEnd: [item: any]
  drag: [item: any, x: number, y: number]
  resizeStart: [item: any]
  resizeEnd: [item: any]
  resize: [item: any, w: number, h: number]
  dropDragOver: [item: any, x: number, y: number]
}>()

provide('layoutEmit', emit)

const containerStyle = computed(() => {
  if (props.width) {
    return { width: `${props.width}px` }
  }
  return {}
})
</script>

<template>
  <div class="vlab-layout" :style="{ ...style, ...containerStyle }">
    <slot />
  </div>
</template>

<style>
.vlab-layout {
  overflow: hidden;
  position: relative;
  width: 100%;
  min-height: 100px;
  box-sizing: border-box;
}
</style>
