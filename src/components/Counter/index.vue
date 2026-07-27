<script setup lang="ts">
import { useCounter } from "@/composables/useCounter/useCounter";

const props = defineProps<{
  initial?: number;
}>();

const { count, inc, dec } = useCounter(props.initial ?? 0);
</script>

<template>
  <div class="vlab-counter">
    <span class="vlab-counter__value">{{ count }}</span>
    <button class="vlab-counter__btn" @click="dec">-</button>
    <button class="vlab-counter__btn" @click="inc">+</button>
  </div>
</template>

<style>
.vlab-counter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vlab-counter__value {
  font-size: 20px;
  font-weight: 600;
  min-width: 40px;
  text-align: center;
}

.vlab-counter__btn {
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

.vlab-counter__btn:hover {
  border-color: #1677ff;
  color: #1677ff;
}
</style>
