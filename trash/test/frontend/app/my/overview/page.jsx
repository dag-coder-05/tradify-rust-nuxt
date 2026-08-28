import Button from "@mui/material/Button";
import { Icon } from "@iconify/react";
import Image from "next/image";

import BProgressLink from "#/shared/bprogress-link";
import ElapsedTime from "#/shared/elapsed-time";

import Welcome from "./welcome";
import Charts from "./charts";

import styles from "./page.module.css";

import woman from "#/public/images/woman-2.webp";

export const metadata = {
  title: "Главная | Tradify",
};

export default function Overview() {
  return (
    <div className={styles.container}>
      <Welcome />
      {/* <Charts /> */}
      <div className={styles.footer}>
        <div className={styles.news}>
          <h6>Обновление 0.4.0</h6>
          <div className={styles.time}>
            <Icon icon="solar:clock-circle-bold" width={15} />
            <span className="caption">
              <ElapsedTime time="2024-02-25T16:49:00Z" /> назад
            </span>
          </div>
          <p className={styles.info}>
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
          <a href="https://t.me/tradifyy" target="_blank">
            <Button className={styles.button}>Все новости</Button>
          </a>
        </div>
        <div>
          <Image src={woman} alt="woman" height={200} className={styles.img} />
          <div className={styles.card}>
            <div className={styles.header}>
              <h4>
                Купи <br />
                подписку бля
              </h4>
              <h2 className={styles.h2}>3,49$</h2>
            </div>
            <p>
              С ежемесячной подпиской можно пользоваться всеми функциями
              веб-приложения
            </p>
            <BProgressLink path="/my/premium">
              <Button className={styles.link}>Подробнее</Button>
            </BProgressLink>
          </div>
        </div>
      </div>
    </div>
  );
}
