<script setup lang="ts">
const emits = defineEmits(["close"]);
</script>
<template>
  <svg
    @click.prevent="emits('close')"
    class="nd-confirm-dialog-close-icon"
    width="15"
    height="15"
    viewBox="-0.5 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 21.32L21 3.32001"
      stroke="#000000"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M3 3.32001L21 21.32"
      stroke="#000000"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
<style>
.nd-confirm-dialog-close-icon {
  cursor: pointer;
}
</style>
