<script setup lang="ts">
import { computed, inject, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    minW?: number
    minH?: number
    maxW?: number
    maxH?: number
    w: number
    h: number
    x: number
    y: number
    static?: boolean
    draggable?: boolean
    resizable?: boolean
  }>(),
  {
    minW: 0,
    minH: 0,
    maxW: Infinity,
    maxH: Infinity,
    static: false,
    draggable: true,
    resizable: true,
  },
)

const emit = defineEmits<{
  move: [x: number, y: number]
  moved: [x: number, y: number]
  resize: [w: number, h: number]
  resized: [w: number, h: number]
}>()

const currentX = ref(props.x)
const currentY = ref(props.y)
const currentW = ref(props.w)
const currentH = ref(props.h)

const dragging = ref(false)
const resizing = ref(false)

const itemStyle = computed(() => ({
  left: `${currentX.value}%`,
  top: `${currentY.value}%`,
  width: `${currentW.value}%`,
  height: `${currentH.value}%`,
}))

function clampW(val: number) {
  return Math.max(props.minW, Math.min(props.maxW, val))
}

function clampH(val: number) {
  return Math.max(props.minH, Math.min(props.maxH, val))
}

function onDragStart(e: MouseEvent) {
  if (props.static || !props.draggable) return
  e.preventDefault()
  dragging.value = true

  const startX = e.clientX
  const startY = e.clientY
  const origX = currentX.value
  const origY = currentY.value
  const container = (e.currentTarget as HTMLElement).closest('.layout') as HTMLElement
  const containerWidth = container?.clientWidth ?? 1

  function onMouseMove(ev: MouseEvent) {
    const dx = ((ev.clientX - startX) / containerWidth) * 100
    const dy = ((ev.clientY - startY) / containerWidth) * 100

    currentX.value = Math.max(0, Math.min(100 - currentW.value, origX + dx))
    currentY.value = Math.max(0, Math.min(100 - currentH.value, origY + dy))

    emit('move', currentX.value, currentY.value)
  }

  function onMouseUp() {
    dragging.value = false
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
    emit('moved', currentX.value, currentY.value)
  }

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

function onResizeStart(e: MouseEvent) {
  if (props.static || !props.resizable) return
  e.stopPropagation()
  e.preventDefault()
  resizing.value = true

  const startX = e.clientX
  const startY = e.clientY
  const origW = currentW.value
  const origH = currentH.value
  const container = (e.currentTarget as HTMLElement).closest('.layout') as HTMLElement
  const containerWidth = container?.clientWidth ?? 1

  function onMouseMove(ev: MouseEvent) {
    const dw = ((ev.clientX - startX) / containerWidth) * 100
    const dh = ((ev.clientY - startY) / containerWidth) * 100

    currentW.value = clampW(origW + dw)
    currentH.value = clampH(origH + dh)

    emit('resize', currentW.value, currentH.value)
  }

  function onMouseUp() {
    resizing.value = false
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
    emit('resized', currentW.value, currentH.value)
  }

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}
</script>

<template>
  <div
    class="layout-item"
    :class="{
      'layout-item--static': static,
      'layout-item--dragging': dragging,
      'layout-item--resizing': resizing,
    }"
    :style="itemStyle"
    @mousedown="onDragStart"
  >
    <div
      v-if="draggable && !static"
      class="layout-item__drag-handle"
    />
    <div class="layout-item__content">
      <slot />
    </div>
    <div
      v-if="resizable && !static"
      class="layout-item__resize-handle"
      @mousedown="onResizeStart"
    />
  </div>
</template>

<style scoped>
.layout-item {
  position: absolute;
  box-sizing: border-box;
  border: 1px solid transparent;
  transition: box-shadow 0.15s;
}

.layout-item:not(.layout-item--static):hover {
  border-color: #1677ff;
}

.layout-item--dragging {
  opacity: 0.85;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  z-index: 2;
  border-color: #1677ff;
}

.layout-item--resizing {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  z-index: 2;
  border-color: #1677ff;
}

.layout-item__content {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.layout-item__drag-handle {
  position: absolute;
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  width: 36px;
  height: 6px;
  border-radius: 3px;
  background: #1677ff;
  opacity: 0;
  transition: opacity 0.15s;
  cursor: grab;
}

.layout-item:hover .layout-item__drag-handle {
  opacity: 0.6;
}

.layout-item--dragging .layout-item__drag-handle {
  opacity: 0.8;
  cursor: grabbing;
}

.layout-item__resize-handle {
  position: absolute;
  right: 3px;
  bottom: 3px;
  z-index: 1;
  width: 14px;
  height: 14px;
  cursor: nwse-resize;
  opacity: 0;
  transition: opacity 0.15s;
  background: linear-gradient(135deg, transparent 50%, #1677ff 50%);
  border-radius: 0 0 2px 0;
}

.layout-item:hover .layout-item__resize-handle {
  opacity: 0.8;
}
</style>
