<script setup>
useHead({
  title: "Главная | Tradify",
});

const user = inject("user");
</script>

<template>
  <div :class="$style.container">
    <LazyWelcome v-if="user.welcome === null" />
    <!-- <div :class="$style.charts">Charts</div>
    <div :class="$style.footer">
      <div :class="['card', $style.news]">
        <h6>Обновление 0.4.0</h6>
        <div :class="[$style.time, 'caption']">
          <Icon name="solar:clock-circle-bold" :size="15" />
          14.09.2025
        </div>
        <p>
          Доброго времени суток, партнёры! В этом обновлении мы немного
          поработали над улучшением UX нашего сервиса:
          <br />
          <br />• В инструментах наложений свечного графика была добавлена
          «линейка» — она позволяет узнать изменение цены в абсолютном и
          процентном соотношениях.
          <br />
          <br />• На странице аккаунта теперь срабатывает мягкая анимация при
          перемещении между вкладками.
          <br />
          <br />• Теперь большинство переиспользуемых данных кешируются прямо на
          клиенте, благодаря чему можно перемещаться по страницам панели
          управления практически без загрузок.
        </p>
        <a
          href="https://t.me/tradifyy"
          target="_blank"
          :class="['button-root', $style.tg]"
        >
          Все новости
        </a>
      </div>
      <div>
        <NuxtImg
          src="/woman-2.webp"
          alt="woman"
          width="140"
          height="200"
          :class="$style.img"
        />
        <div :class="['card', $style.premium]">
          <div :class="$style.header">
            <h4>
              Купи <br />
              подписку бля
            </h4>
            <h2 :class="$style.price">$1</h2>
          </div>
          <p>
            С ежемесячной подпиской можно пользоваться всеми функциями
            веб-приложения
          </p>
          <NuxtLink to="/my/premium" :class="['button-root', $style.more]">
            Подробнее
          </NuxtLink>
        </div>
      </div>
    </div> -->
  </div>
</template>

<style module>
.container {
  max-width: 1356px;
  margin-left: auto;
  margin-right: auto;
}

/* charts */
/* charts */
/* charts */
/* charts */
/* charts */
/* charts */
/* charts */
/* charts */
/* charts */

.grid {
  gap: 24px;
  display: flex;
  flex-flow: wrap;
}

.grid > * {
  --Grid-parent-columns: 12;
  --Grid-parent-rowSpacing: 24px;
  --Grid-parent-columnSpacing: 24px;
}

.item {
  padding: 24px;
  display: flex;
  align-items: center;
}

.md4 {
  width: calc(
    100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) *
      (24px / var(--Grid-parent-columns))
  );
}

.md6_lg4 {
  width: calc(
    100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) *
      (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns))
  );
}

.md6_lg8 {
  width: calc(
    100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) *
      (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns))
  );
}

.grow {
  flex-grow: 1;
}

.h3 {
  margin-top: 12px;
  margin-bottom: 8px;
  font-family: Barlow;
}

/* .stack {
  gap: 4px;
  display: flex;
  align-items: center;
} */

.span {
  width: 24px;
  height: 24px;
  display: flex;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
}

.span_success {
  color: var(--success-dark);
  background-color: rgba(var(--success-mainChannel) / 0.16);
}
html[data-dark] .span_success {
  color: var(--success-light);
}

.span_error {
  color: var(--error-dark);
  background-color: rgba(var(--error-mainChannel) / 0.16);
}
html[data-dark] .span_error {
  color: var(--error-light);
}

.sec {
  color: var(--text-secondary);
}

.donut {
  width: 240px;
  height: 240px;
  margin: 48px auto;
}

.h6 {
  padding-top: 24px;
  padding-left: 24px;
  padding-right: 24px;
}

.divider {
  border-style: dashed;
  border-width: 0px 0px thin;
  border-color: var(--divider);
}

.ledends {
  gap: 16px;
  display: flex;
  padding-top: 16px;
  padding-bottom: 24px;
  justify-content: center;
}

.legend {
  gap: 6px;
  display: flex;
  font-weight: 500;
  align-items: center;
  font-size: 0.8125rem;
}

.marker {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: var(--i);
}

.chart {
  padding-right: 24px;
}

.radialBar {
  width: 260px;
  margin: 24px auto 48px;
}

.box {
  padding: 24px;
}

.sum {
  margin-bottom: 8px;
}

.flex {
  gap: 24px;
  display: flex;
  flex-direction: column;
}

.flexitem {
  display: flex;
  justify-content: space-between;
}

.column {
  gap: 24px;
  display: flex;
  flex-direction: column;
}

.mini {
  padding: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.barlow {
  font-family: Barlow;
}

.polarArea {
  display: flex;
  column-gap: 48px;
  padding-top: 48px;
  align-items: center;
  padding-bottom: 48px;
  justify-content: center;
}

.ul {
  gap: 20px;
  display: grid;
  flex-wrap: wrap;
  grid-template-columns: repeat(2, 1fr);
}

.li {
  gap: 6px;
  display: flex;
  align-items: center;
}

.label {
  font-size: 0.8125rem;
  font-weight: 500;
}

.extra {
  display: grid;
  text-align: center;
  grid-template-columns: repeat(2, 1fr);
}

.block {
  padding-top: 16px;
  padding-bottom: 16px;
}

.right {
  border-right: dashed 1px var(--divider);
}

.p {
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.count {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.5;
  font-family: "Barlow";
}

@media (width < 1200px) {
  .md6_lg4 {
    width: calc(
      100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) *
        (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns))
    );
  }
  .md6_lg8 {
    width: calc(
      100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) *
        (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns))
    );
  }
  .polarArea {
    flex-direction: column;
    gap: 48px;
  }
  .count {
    font-size: 1.25rem;
  }
}
@media (width < 900px) {
  .md4 {
    width: calc(
      100% * 12 / var(--Grid-parent-columns) -
        (var(--Grid-parent-columns) - 12) * (24px / var(--Grid-parent-columns))
    );
  }
  .md6_lg4 {
    width: calc(
      100% * 12 / var(--Grid-parent-columns) -
        (var(--Grid-parent-columns) - 12) * (24px / var(--Grid-parent-columns))
    );
  }
  .md6_lg8 {
    width: calc(
      100% * 12 / var(--Grid-parent-columns) -
        (var(--Grid-parent-columns) - 12) * (24px / var(--Grid-parent-columns))
    );
  }
}

/* footer */
/* footer */
/* footer */
/* footer */
/* footer */

.footer {
  display: flex;
  margin-top: 24px;
}

.news {
  display: flex;
  margin-right: 24px;
  flex-direction: column;
}

.time {
  gap: 4px;
  color: var(--text-secondary);
  display: flex;
  margin-top: 6px;
  margin-bottom: 24px;
}

.tg {
  width: 100%;
  color: #0c68e9;
  height: 48px;
  display: flex;
  border: 1px solid #0c68e97a;
  font-size: 0.9375rem;
  margin-top: auto;
  align-items: center;
  justify-content: center;
}
.tg:hover {
  box-shadow: 0 0 0 0.75px #0c68e9;
  border-color: #0c68e9;
  background-color: #0c68e91f;
}

.premium {
  width: 480px;
  color: #fff;
  padding: 130px 40px 40px;
  margin-top: -120px;
  background: linear-gradient(135deg, #7635dc, #431a9e);
}

.img {
  filter: drop-shadow(0 12px 24px #0000003d);
  margin-left: 40px;
}

.header {
  display: flex;
  margin-bottom: 16px;
  justify-content: space-between;
}

.more {
  color: #000;
  display: inline-block;
  margin-top: 24px;
  background-color: #ffab00;
}
.more:hover {
  box-shadow: 0 8px 16px 0 #ffab003d;
  background-color: #b76e00;
}

.price {
  font-family: "Barlow";
}

@media (width < 900px) {
  .footer {
    flex-direction: column;
  }
}
</style>
