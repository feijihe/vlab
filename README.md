__This is a learning-practice Vue component libray, Not for production.__

## install

```shell
npm install vlab --save
# or 
pnpm install vlab
# or 
yarn add vlab
# or 
bun add vlab
```

## Basic usage

```vue
<script setup lang="ts">
import 'vlab/style.css'
import { TheButton, useCounter } from 'vlab'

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
