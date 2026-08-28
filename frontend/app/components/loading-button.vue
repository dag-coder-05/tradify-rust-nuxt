<script setup>
const props = defineProps(["loading"]);
</script>

<template>
  <button :class="['button-root', 'contained', { [$style.loading]: loading }]">
    <slot />
    <span v-if="loading" :class="$style.loader">
      <svg :class="$style.svg" viewBox="22 22 44 44">
        <circle
          cx="44"
          cy="44"
          r="20.2"
          fill="none"
          stroke-width="3.6"
          :class="$style.circle"
        />
      </svg>
    </span>
  </button>
</template>

<style module>
.loading {
  color: transparent;
  position: relative;
  user-select: none;
  pointer-events: none;
  background-color: #919eab3d;
}

.loader {
  top: 10px;
  left: 50%;
  color: #919eabcc;
  width: 16px;
  height: 16px;
  position: absolute;
  transform: translate(-50%);
}

.svg {
  animation: rotate 1.4s linear 0s infinite normal none running;
  transform-origin: center;
}

.circle {
  stroke: currentColor;
  stroke-linecap: round;
  animation: dash 1.4s ease-in-out infinite normal none running;
}

@keyframes rotate {
  100% {
    transform: rotate(360deg);
  }
}

@keyframes dash {
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 100, 200;
    stroke-dashoffset: -15px;
  }
  100% {
    stroke-dasharray: 100, 200;
    stroke-dashoffset: -126px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .svg,
  .circle {
    animation: none;
  }
}
</style>
