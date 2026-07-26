<script setup lang="ts">
import { useCounter } from "@/composables/useCounter/useCounter";

const props = defineProps<{
  initial?: number;
}>();

const { count, inc, dec } = useCounter(props.initial ?? 0);
</script>

<template>
  <div class="counter">
    <span class="counter__value">{{ count }}</span>
    <button class="counter__btn" @click="dec">-</button>
    <button class="counter__btn" @click="inc">+</button>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.counter__value {
  font-size: 20px;
  font-weight: 600;
  min-width: 40px;
  text-align: center;
}

.counter__btn {
  width: 32px;
  height: 32px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background-color: #fff;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.counter__btn:hover {
  border-color: #1677ff;
  color: #1677ff;
}
</style>
