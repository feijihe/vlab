## Usage

```vue
<script setup>
import { Layout, LayoutItem } from 'vlabkit';
</script>

<template>
  <Layout >
    <LayoutItem :w="50" :h="50" :x="0" :y="0">
        <div class="layout-item"></div>
    </LayoutItem>
    <LayoutItem :w="50" :h="50" :x="50" :y="0">
        <div class="layout-item"></div>
    </LayoutItem>
  </Layout>
</template>

<style >
.layout-item {
    border: 1px solid #ccc;
}
</style>
```

## Layout API

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| width | Number | auto | Container width in pixels |

### Events

| Event | Type | Description |
| --- | --- |
| onLayoutChange | EventCallback | Emitted when the layout changes |
| onDragStart | EventCallback | Emitted when a drag starts |
| onDragEnd | EventCallback | Emitted when a drag ends |
| onDrag | EventCallback | Emitted when a drag is in progress |
| onResizeStart | EventCallback | Emitted when a resize starts |
| onResizeEnd | EventCallback | Emitted when a resize ends |
| onResize | EventCallback | Emitted when a resize is in progress |
| onDropDragOver | EventCallback | Emitted when a drag is over a drop target |

## LayoutItem API

### Props

```TS
interface LayoutItemProps {
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  w: number;
  h: number;
  x: number;
  y: number;
  static?: boolean; // Whether the item is static and cannot be moved or resized
  draggable?: boolean;
  resizable?: boolean;
}
```

### Events

| Event | Type | Description |
| --- | --- |
| move | EventCallback | Emitted when the item is moved |
| moved | EventCallback | Emitted when the item is moved to a new position |
| resize | EventCallback | Emitted when the item is resized |
| resized | EventCallback | Emitted when the item resize ends |
