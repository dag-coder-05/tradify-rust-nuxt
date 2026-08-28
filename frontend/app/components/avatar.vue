<template>
  <div class="avatar-root">
    <slot />
  </div>
</template>

<style>
.avatar-root {
  color: #1c252e;
  cursor: pointer;
  display: flex;
  font-weight: 600;
  align-items: center;
  border-radius: 50%;
  justify-content: center;
  text-transform: uppercase;
  background-color: #ffab00;
}
</style>
