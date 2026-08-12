# 开始

## 基本用法

```vue
<script setup lang="ts">
import 'vlabkit/style.css'
import { TheButton } from 'vlabkit/Components'
import { useCounter } from 'vlabkit/Composables'

const { count, inc, dec } = useCounter(0)
</script>

<template>
  <div>
    {{ count }}
    <button @click="dec">-</button>
    <button @click="inc">+</button>
  </div>
  <TheButton>按钮</TheButton>
</template>
```
