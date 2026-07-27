<script setup lang="ts">
defineProps<{
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
}>();

defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <button
    class="vlab-the-button"
    :class="[`vlab-the-button--${variant ?? 'primary'}`]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style>
.vlab-the-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition:
    opacity 0.2s,
    background-color 0.2s,
    border-color 0.2s;
}

.vlab-the-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.vlab-the-button--primary {
  background-color: #1677ff;
  color: #fff;
}

.vlab-the-button--primary:hover:not(:disabled) {
  background-color: #4096ff;
}

.vlab-the-button--secondary {
  background-color: #fff;
  color: #333;
  border-color: #d9d9d9;
}

.vlab-the-button--secondary:hover:not(:disabled) {
  color: #1677ff;
  border-color: #1677ff;
}

.vlab-the-button--danger {
  background-color: #ff4d4f;
  color: #fff;
}

.vlab-the-button--danger:hover:not(:disabled) {
  background-color: #ff7875;
}
</style>
