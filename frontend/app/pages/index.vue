<script setup>
definePageMeta({
  layout: "root",
});

useHead({
  title: "Tradify — современный дневник трейдера",
});
</script>

<template>
  <div :class="$style.vh">
    <div :class="$style.fixed">
      <Container :class="$style.hero">
        <h1 :class="$style.h1">
          <span :class="$style.opacity">Начните свою</span>
          торговлю с
          <span :class="$style.tradify">Tradify</span>
        </h1>
        <p :class="$style.description">
          Криптовалютный дневник трейдера, предназначенный для улучшения
          стратегии вашей торговли. Регистрируйтесь, подключайте криптобиржи и
          ведите детальный анализ сделок – всё в одном месте для успешного
          трейдинга.
        </p>
        <div>
          <NuxtLink
            to="/my/overview"
            :class="['button', 'contained', $style.large]"
            @click="progress()"
          >
            <Icon name="iconoir:flash" :size="24" class="start-icon" />
            <span>
              Панель управления
              <div :class="$style.version">v0.0.4</div>
            </span>
          </NuxtLink>
          <a
            href="https://t.me/tradifyy"
            target="_blank"
            :class="['button', $style.large, $style.telegram]"
          >
            <Icon name="uim:telegram-alt" :size="24" class="start-icon" />
            Telegram
          </a>
        </div>
      </Container>
      <div :class="$style.overlay" />
    </div>
  </div>
  <div :class="$style.parallax">
    <section :class="$style.section">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta provident
      officiis nam, tempora fugit iste odio delectus. Facere sequi, recusandae
      placeat laudantium ipsa labore eaque tempora obcaecati odit ut quidem
      eveniet quaerat illo, quo iure error velit. Odio est incidunt dolores
      beatae quas! Nulla accusamus illum molestiae velit fugit temporibus
      commodi nihil??
    </section>
    <section :class="$style.section">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta provident
      officiis nam, tempora fugit iste odio delectus. Facere sequi, recusandae
      placeat laudantium ipsa labore eaque tempora obcaecati odit ut quidem
      eveniet quaerat illo, quo iure error velit. Odio est incidunt dolores
      beatae quas! Nulla accusamus illum molestiae velit fugit temporibus
      commodi nihil??
    </section>
    <section :class="$style.section">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta provident
      officiis nam, tempora fugit iste odio delectus. Facere sequi, recusandae
      placeat laudantium ipsa labore eaque tempora obcaecati odit ut quidem
      eveniet quaerat illo, quo iure error velit. Odio est incidunt dolores
      beatae quas! Nulla accusamus illum molestiae velit fugit temporibus
      commodi nihil??
    </section>
    <section :class="$style.section">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta provident
      officiis nam, tempora fugit iste odio delectus. Facere sequi, recusandae
      placeat laudantium ipsa labore eaque tempora obcaecati odit ut quidem
      eveniet quaerat illo, quo iure error velit. Odio est incidunt dolores
      beatae quas! Nulla accusamus illum molestiae velit fugit temporibus
      commodi nihil??
    </section>
  </div>
</template>

<style module>
.vh {
  height: 100vh;
  margin-top: -72px;
  min-height: 760px;
  max-height: 1440px;
}

.fixed {
  width: 100%;
  height: 100%;
  position: fixed;
}

.hero {
  display: flex;
  max-width: 730px;
  margin-top: 160px;
  align-items: center;
  flex-direction: column;
}

.h1 {
  display: flex;
  flex-wrap: wrap;
  font-size: 4.5rem;
  line-height: 90px;
  justify-content: center;
}

.opacity {
  opacity: 0.24;
}

.start-icon {
  margin-right: 8px;
  margin-left: -4px;
}

.large {
  height: 52px;
  padding: 8px 16px;
  display: inline-flex;
  align-items: center;
}

.version {
  opacity: 0.64;
  font-size: 0.625rem;
  margin-top: -4px;
  line-height: 18px;
  font-weight: 500;
}

.telegram {
  color: #0c68e9;
  border: 1px solid #0c68e9;
  margin-left: 16px;
}
.telegram:hover {
  box-shadow: #0c68e9 0px 0px 0px 0.75px;
  border-color: #0c68e9;
  background-color: #0c68e914;
}

.tradify {
  margin-left: 12px;
  background-size: 400%;
  background-clip: text;
  background-image: linear-gradient(
    300deg,
    rgb(12, 104, 233) 0%,
    rgb(255, 171, 0) 25%,
    rgb(12, 104, 233) 50%,
    rgb(255, 171, 0) 75%,
    rgb(12, 104, 233) 100%
  );
  -webkit-text-fill-color: transparent;
  animation: text 13s linear infinite;
}

.description {
  font-size: 20px;
  margin-top: 24px;
  text-align: center;
  line-height: 36px;
  margin-bottom: 40px;
}

.section {
  padding-bottom: 80px;
}

.overlay {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  position: absolute;
  background-size: cover;
  background-position: center center;
  background-image: url(/hero-blur.webp),
    linear-gradient(
      180deg,
      var(--background-default) 12%,
      rgba(var(--background-defaultChannel) / 96%) 50%,
      var(--background-default) 88%
    ),
    url(/background-1.webp);
}
[light] .overlay {
  background-image: linear-gradient(
      180deg,
      var(--background-default) 12%,
      rgba(var(--background-defaultChannel) / 92%) 50%,
      var(--background-default) 88%
    ),
    url(/background-1.webp);
}

.parallax {
  position: relative;
  background-color: inherit;
}

@media (width < 1200px) {
  .h1 {
    font-size: 2.75rem;
    line-height: 1.33;
  }
  .description {
    font-size: 0.875rem;
    line-height: 1.57143;
  }
}
@media (width < 900px) {
  .h1 {
    font-size: 2.5rem;
  }
}
@media (width < 600px) {
  .h1 {
    font-size: 2rem;
  }
}

@keyframes text {
  0% {
    background-position-x: 0%;
  }
  100% {
    background-position-x: 200%;
  }
}
@keyframes x {
  0% {
    transform: translateX(0px);
  }
  50% {
    transform: translateX(23px);
  }
  100% {
    transform: translateX(0px);
  }
}
@keyframes y {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(23px);
  }
  100% {
    transform: translateY(0px);
  }
}
@keyframes translateY {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes translate-Y {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 0.4;
    transform: translateY(0);
  }
}
@keyframes opacity {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
