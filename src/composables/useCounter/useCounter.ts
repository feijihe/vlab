import { ref } from "vue";

export function useCounter(initialValue = 0) {
  const count = ref(initialValue);

  function inc() {
    count.value++;
  }

  function dec() {
    count.value--;
  }

  return { count, inc, dec };
}
