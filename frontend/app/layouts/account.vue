<script setup>
useHead({
  title: "Аккаунт | Tradify",
});

import { motion, AnimatePresence } from "motion-v";
</script>

<template>
  <Container>
    <h4>Аккаунт</h4>
    <div :class="$style.tabs">
      <NuxtLink
        v-for="tab in [
          ['general', 'user-id-bold', 'Основное'],
          ['keys', 'key-minimalistic-square-bold', 'Ключи'],
          ['security', 'lock-keyhole-bold', 'Безопасность'],
        ]"
        replace
        :key="tab[0]"
        :to="tab[0]"
        :class="$style.tab"
      >
        <div :class="$style.content">
          <Icon :name="'solar:' + tab[1]" :size="24" /> {{ tab[2] }}
        </div>
        <motion.div
          v-if="$route.path === `/my/account/${tab[0]}`"
          :class="$style.underline"
          layout-id="underline"
        />
      </NuxtLink>
    </div>
    <AnimatePresence mode="wait">
      <motion.div
        :key="$route.path"
        :initial="{ y: 10, opacity: 0 }"
        :animate="{ y: 0, opacity: 1 }"
        :exit="{ y: -10, opacity: 0 }"
        :transition="{ duration: 0.2 }"
      >
        <slot />
      </motion.div>
    </AnimatePresence>
  </Container>
</template>

<style module>
.tabs {
  display: flex;
  margin-top: 40px;
  margin-bottom: 40px;
}

.tab {
  margin-right: 40px;
}
.tab:global(.router-link-active) {
  color: #0c68e9;
}

.content {
  gap: 8px;
  display: flex;
  font-size: 0.875rem;
  font-weight: 500;
  align-items: center;
  padding-bottom: 16px;
}

.underline {
  height: 2px;
  background: #0c68e9;
}
</style>
