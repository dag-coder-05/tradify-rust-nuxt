<script setup>
import { animation } from "~/utils/progress";
</script>

<template>
  <div class="bar" v-show="animation" @animationend="animation = false">
    <div class="peq" />
  </div>
</template>
