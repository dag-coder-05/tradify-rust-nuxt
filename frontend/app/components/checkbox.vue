<script setup>
import Checkbox from "primevue/checkbox";

// defineOptions({
//   inheritAttrs: false,
// });
</script>

<template>
  <IconButton type="button" class="checkbox-button">
    <Checkbox v-bind="$attrs">
      <template #icon="{ checked }">
        <Icon
          v-if="checked"
          name="codex:check"
          class="checkbox-icon"
          :size="15"
        />
      </template>
    </Checkbox>
  </IconButton>
</template>

<style>
.checkbox-button {
  cursor: default;
}

.checkbox-icon {
  color: var(--background-default);
}
</style>
