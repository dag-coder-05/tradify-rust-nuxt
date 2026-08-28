import ButtonBase from "@mui/material/ButtonBase";

import { Icon } from "@iconify/react";
import Image from "next/image";

import Timer from "#/app/my/overview/timer";
import BLink from "#/shared/b-link";

import Welcome from "./welcome";
import Charts from "./charts";

import woman from "#/assets/woman-2.webp";

import styles from "./page.module.css";

export const metadata = {
  title: "Главная | Tradify",
};

export default function Overview() {
  return (
    <div className={styles.container}>
      <Welcome />
      <Charts />
      <div className={styles.footer}>
        <div className={styles.news}>
          <h6>Обновление 0.4.0</h6>
          <div className={styles.time + " " + "caption"}>
            <Icon icon="solar:clock-circle-bold" width={15} />
            <Timer time="2024-02-25T16:49:00Z" /> назад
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
            <br />• Теперь большинство переиспользуемых данных кешируются прямо
            на клиенте, благодаря чему можно перемещаться по страницам панели
            управления практически без загрузок.
          </p>
          <ButtonBase
            href="https://t.me/tradifyy"
            target="_blank"
            className={styles.tg}
          >
            Все новости
          </ButtonBase>
        </div>
        <div>
          <Image src={woman} alt="woman" height={200} className={styles.img} />
          <div className={styles.card}>
            <div className={styles.header}>
              <h4>
                Купи <br />
                подписку бля
              </h4>
              <h2 className={styles.price}>2,49$</h2>
            </div>
            <p>
              С ежемесячной подпиской можно пользоваться всеми функциями
              веб-приложения
            </p>
            <ButtonBase
              href="/my/premium"
              className={styles.more}
              LinkComponent={BLink}
            >
              Подробнее
            </ButtonBase>
          </div>
        </div>
      </div>
    </div>
  );
}
