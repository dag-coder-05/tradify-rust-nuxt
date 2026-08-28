import { ref, onMounted, onUnmounted } from "vue";

export default function () {
  const scrolled = ref(false);

  function onScroll() {
    scrolled.value = window.scrollY > 10;
  }

  onMounted(() => window.addEventListener("scroll", onScroll));
  onUnmounted(() => window.removeEventListener("scroll", onScroll));

  return scrolled;
}
