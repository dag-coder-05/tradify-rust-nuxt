import { ref } from "vue";

export const animation = ref(false);

export default function () {
  animation.value = false;
  requestAnimationFrame(() => {
    animation.value = true;
  });
}
