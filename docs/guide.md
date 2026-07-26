# 开始

## 基本用法

```vue
<script setup lang="ts">
import 'vlab/style.css'
import { TheButton } from 'vlab/Components'
import { useCounter } from 'vlab/Composables'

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
