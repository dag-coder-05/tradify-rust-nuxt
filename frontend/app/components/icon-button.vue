<template>
  <button class="ibutton-root">
    <slot />
  </button>
</template>

<style>
.ibutton-root {
  color: var(--text-secondary);
  padding: 8px;
  display: flex;
  transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 50%;
}
.ibutton-root:hover {
  background-color: #919eab14;
}
</style>
