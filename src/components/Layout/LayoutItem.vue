<script setup lang="ts">
import { computed, ref } from 'vue'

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
    showLayout?: boolean
    static?: boolean
    draggable?: boolean
    resizable?: boolean
    dragAxis?: 'both' | 'x' | 'y'
    resizeAxis?: 'both' | 'x' | 'y'
  }>(),
  {
    minW: 0,
    minH: 0,
    maxW: Infinity,
    maxH: Infinity,
    showLayout: false,
    static: false,
    draggable: true,
    resizable: true,
    dragAxis: 'both',
    resizeAxis: 'both',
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
  left: `${currentX.value}px`,
  top: `${currentY.value}px`,
  width: `${currentW.value}px`,
  height: `${currentH.value}px`,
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
  const container = (e.currentTarget as HTMLElement).closest('.vlab-layout') as HTMLElement
  const containerWidth = container?.clientWidth ?? 1

  function onMouseMove(ev: MouseEvent) {
    const dx = props.dragAxis !== 'y' ? ev.clientX - startX : 0
    const dy = props.dragAxis !== 'x' ? ev.clientY - startY : 0
    const containerHeight = container?.clientHeight ?? 1

    currentX.value = Math.max(0, Math.min(containerWidth - currentW.value, origX + dx))
    currentY.value = Math.max(0, Math.min(containerHeight - currentH.value, origY + dy))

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
  // const container = (e.currentTarget as HTMLElement).closest('.vlab-layout') as HTMLElement
  // const containerWidth = container?.clientWidth ?? 1

  function onMouseMove(ev: MouseEvent) {
    const dw = props.resizeAxis !== 'y' ? ev.clientX - startX : 0
    const dh = props.resizeAxis !== 'x' ? ev.clientY - startY : 0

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
    class="vlab-layout-item"
    :class="{
      'vlab-layout-item--static': static,
      'vlab-layout-item--dragging': dragging,
      'vlab-layout-item--resizing': resizing,
    }"
    :style="itemStyle"
    @mousedown="onDragStart"
  >
    <div v-if="draggable && !static" class="vlab-layout-item__drag-handle" />
    <div v-if="showLayout" class="layout-info">
      <span>x: {{ currentX }}</span>
      <span>y: {{ currentY }}</span>
      <span>w: {{ currentW }}</span>
      <span>h: {{ currentH }}</span>
    </div>
    <div class="vlab-layout-item__content">
      <slot />
    </div>
    <div
      v-if="resizable && !static"
      class="vlab-layout-item__resize-handle"
      @mousedown="onResizeStart"
    />
  </div>
</template>

<style>
.vlab-layout-item {
  position: absolute;
  box-sizing: border-box;
  transition: box-shadow 0.15s;
}

.vlab-layout-item .layout-info {
  visibility: hidden;
  font-size: 12px;
  display: flex;
  flex-direction: column;
  position: absolute;
  right: -35px;
  top: -20px;
  text-wrap: nowrap;
  z-index: 99;
}

.vlab-layout-item:hover .layout-info {
  visibility: visible;
}

.vlab-layout-item:not(.vlab-layout-item--static):hover {
  border-color: #1677ff;
}

.vlab-layout-item--dragging {
  opacity: 0.85;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  z-index: 2;
  border-color: #1677ff;
}

.vlab-layout-item--resizing {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  z-index: 2;
  border-color: #1677ff;
}

.vlab-layout-item__content {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.vlab-layout-item__drag-handle {
  position: absolute;
  top: 2px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  width: 36px;
  height: 3px;
  border-radius: 3px;
  background: #1677ff;
  opacity: 0;
  transition: opacity 0.15s;
  cursor: grab;
}

.vlab-layout-item:hover .vlab-layout-item__drag-handle {
  opacity: 0.6;
}

.vlab-layout-item--dragging .vlab-layout-item__drag-handle {
  opacity: 0.8;
  cursor: grabbing;
}

.vlab-layout-item__resize-handle {
  position: absolute;
  right: 3px;
  bottom: 3px;
  z-index: 1;
  width: 10px;
  height: 10px;
  cursor: nwse-resize;
  opacity: 0;
  transition: opacity 0.15s;
  background: linear-gradient(135deg, transparent 50%, #1677ff 50%);
  border-radius: 0 0 2px 0;
}

.vlab-layout-item:hover .vlab-layout-item__resize-handle {
  opacity: 0.8;
}
</style>
