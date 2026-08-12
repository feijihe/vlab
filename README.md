__This is a learning-practice Vue component libray, Not for production.__

## install

```shell
npm install vlabkit --save
# or 
pnpm install vlabkit
# or 
yarn add vlabkit
# or 
bun add vlabkit
```

## Basic usage

```vue
<script setup lang="ts">
import 'vlabkit/style.css'
import { TheButton, useCounter } from 'vlabkit'

const { count, inc, dec } = useCounter(0)

</script>

<template>
  <div>
      {{ count }}
      <TheButton @click="dec">-</TheButton>
      <TheButton type="primary" @click="inc">+</TheButton>
  </div>
</template>

```
