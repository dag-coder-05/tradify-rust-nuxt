<template>
  <div class="container-root"><slot /></div>
</template>

<style>
.container-root {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 24px;
  padding-right: 24px;
}

@media (width < 600px) {
  .container-root {
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
