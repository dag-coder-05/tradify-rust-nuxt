<script setup>
const scrolled = useScroll();
</script>

<template>
  <header :class="['appbar-root', { scrolled }]">
    <slot />
  </header>
</template>

<style>
.appbar-root {
  top: 0;
  height: 72px;
  z-index: 100;
  position: sticky;
  transition: box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
    background-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
}
.scrolled {
  box-shadow: 0 8px 16px 0 light-dark(#919eab14, #00000014);
  backdrop-filter: blur(6px);
  background-color: light-dark(#f4f6f8cc, #141a21cc);
}
</style>
