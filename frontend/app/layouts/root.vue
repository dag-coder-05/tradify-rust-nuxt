<template>
  <Appbar>
    <Container :class="$style.container">
      <Logo :class="$style.logo" />
      <div :class="$style.space" />
      <nav class="subtitle2">
        <NuxtLink to="/" :class="$style.link" @click="progress()">
          Главная
        </NuxtLink>
        <NuxtLink to="/faq" :class="$style.link" @click="progress()">
          FAQ
        </NuxtLink>
      </nav>
      <Settings :class="$style.right" />
      <NuxtLink
        to="/login"
        :class="['button-root', 'outlined', $style.right]"
        @click="progress()"
      >
        Войти
      </NuxtLink>
      <NuxtLink
        to="/register"
        :class="['button-root', 'contained']"
        @click="progress()"
      >
        Создать аккаунт
      </NuxtLink>
    </Container>
  </Appbar>
  <main>
    <slot />
  </main>
  <footer :class="$style.footer">
    <Divider :class="$style.divider" />
    <Container>
      <Logo />
      <div :class="$style.box">
        <div :class="$style.view">
          <p class="body2">
            Криптовалютный дневник трейдера, предназначенный для улучшения
            стратегии вашей торговли. Регистрируйтесь, подключайте криптобиржи и
            ведите детальный анализ сделок – всё в одном месте для успешного
            трейдинга.
          </p>
        </div>
        <div :class="$style.catalog">// links...</div>
      </div>
      <p class="body2">© Все права защищены.</p>
    </Container>
  </footer>
</template>

<style module>
.container {
  height: 100%;
  display: flex;
  align-items: center;
}

.logo {
  height: 40px;
}

.space {
  flex: 1 1 auto;
}

.link {
  position: relative;
  transition: color 200ms cubic-bezier(0.4, 0, 0.2, 1);
  margin-right: 40px;
}
.link[href="/faq"] {
  margin-right: 20px;
}

.link::before {
  top: 35%;
  left: -12px;
  scale: 0;
  width: 6px;
  height: 6px;
  content: "";
  position: absolute;
  transition: scale 200ms cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 50%;
  pointer-events: none;
  background-color: var(--text-disabled);
}

:global(.router-link-active).link {
  color: #0c68e9;
}
:global(.router-link-active).link::before {
  scale: 1;
  background-color: #0c68e9;
}

.link:hover::before {
  scale: 1;
}

.right {
  margin-right: 12px;
}

/*  */

.footer {
  position: relative;
  padding-bottom: 40px;
  background-color: inherit;
}

.divider {
  margin-bottom: 80px;
}

.box {
  display: flex;
  margin-top: 24px;
  margin-bottom: 80px;
  justify-content: space-between;
}

.view {
  max-width: 280px;
}

.catalog {
  gap: 40px;
  display: flex;
}
</style>
