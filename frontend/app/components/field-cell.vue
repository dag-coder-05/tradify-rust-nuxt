<script setup>
defineProps(["field", "cell", "value"]);
</script>

<template>
  <slot :name="field">
    <td :class="cell">{{ value && formix(value) }}</td>
  </slot>
</template>
