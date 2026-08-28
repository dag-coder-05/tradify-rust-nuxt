<template>
  <main :class="$style.main">
    <Logo :class="$style.logo" />
    <Settings :class="$style.settings" />
    <div :class="$style.left">
      <h3>Manage the job</h3>
      <p :class="$style.quote">More effectively with optimized workflows.</p>
      <NuxtImg src="/auth.png" alt="auth" width="432" height="324" />
    </div>
    <div :class="$style.right">
      <div :class="$style.box"><slot /></div>
    </div>
  </main>
</template>

<style module>
.main {
  height: 100vh;
  display: flex;
}

.left {
  display: flex;
  text-align: center;
  padding-left: 24px;
  padding-right: 24px;
  flex-direction: column;
  background-size: cover;
  justify-content: center;
  background-image: linear-gradient(
      0deg,
      light-dark(#f4f6f8eb, #141a21eb),
      light-dark(#f4f6f8eb, #141a21eb)
    ),
    url(/background-3-blur.webp);
  background-position: center;
}

.logo {
  top: 16px;
  left: 24px;
  position: absolute;
}

.settings {
  top: 16px;
  right: 24px;
  position: absolute;
}

.quote {
  color: var(--text-secondary);
  margin-top: 16px;
  margin-bottom: 64px;
}

.right {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.box {
  width: 100%;
  max-width: 420px;
}

@media (width < 600px) {
  .left {
    display: none;
  }
}
</style>
