__This is a learning-practice Vue component libray, Not for production.__

## install

```shell
npm install XXX --save
# or 
pnpm install XXX
# or 
yarn add XXX
# or 
bun add XXX
```

## Basic usage

```vue
<script setup lang="ts">
import 'XXX/style.css'
import { TheButton } from 'XXX/Components'
import { useCounter } from 'XXX/Composables'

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
