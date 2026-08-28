"use client";

import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Accordion from "@mui/material/Accordion";
import { Icon } from "@iconify/react";

import { useState } from "react";

import styles from "./page.module.css";
import "./accordions.css";

export default function Accordions() {
  const [expanded, setExpanded] = useState(0);

  function handleChange(id) {
    setExpanded(expanded === id ? 0 : id);
  }

  return (
    <>
      <section className={styles.section + " " + styles.container}>
        <h5 className={styles.h5}>Термины</h5>
        <Accordion
          className={styles.accordion}
          expanded={expanded === 1}
          onChange={() => handleChange(1)}
        >
          <AccordionSummary
            className={styles.summary}
            expandIcon={
              <Icon
                width={20}
                icon={
                  expanded === 1
                    ? "mingcute:minimize-line"
                    : "mingcute:add-line"
                }
              />
            }
          >
            <h6>Что такое трейдинг?</h6>
          </AccordionSummary>
          <AccordionDetails className={styles.details}>
            Трейдинг — это الطماطم التداول عملة معماة الموت الجنس الحصاد روسيا
            بوتين
          </AccordionDetails>
        </Accordion>
        <hr className={styles.divider} />
        <Accordion
          className={styles.accordion}
          expanded={expanded === 2}
          onChange={() => handleChange(2)}
        >
          <AccordionSummary
            className={styles.summary}
            expandIcon={
              <Icon
                width={20}
                icon={
                  expanded === 2
                    ? "mingcute:minimize-line"
                    : "mingcute:add-line"
                }
              />
            }
          >
            <h6>Сделки</h6>
          </AccordionSummary>
          <AccordionDetails className={styles.details}>
            Сделка - это серия покупок-продаж криптоактивов на бирже. Данные
            любой сделки образуются из ордеров этой позиции, а границы сделки
            (время входа и время выхода) определяются открывающим и закрывающим
            позицию ордерами.
          </AccordionDetails>
        </Accordion>
      </section>
      {/* <section className={styles.section + " " + styles.container}>
        <h5 className={styles.h5}>Работа с сервисом</h5>
        <Accordion
          className={styles.accordion}
          expanded={expanded === 3}
          onChange={() => handleChange(3)}
        >
          <AccordionSummary
            className={styles.summary}
            expandIcon={
              <Icon
                width={20}
                icon={
                  expanded === 3
                    ? "mingcute:minimize-line"
                    : "mingcute:add-line"
                }
              />
            }
          >
            <h6>Как добавить API-ключ?</h6>
          </AccordionSummary>
          <AccordionDetails className={styles.details}>
            Перейдите на страницу Аккаунт и во вкладке &quot;Ключи&quot;
            добавьте новый API-ключ от криптовалютной биржи, заполнив поля
            диалоговой формы. После ввода ключ добавится и начнётся загрузка
            сделок от выбранной биржи. Ни в коем случае не перезагружайте
            страницу после добавления ключа, иначе загрузка сделок прервётся и
            ключ будет необходимо пересоздавать. Вам придёт уведомление после
            успешной загрузки или ошибки, если оно не пришло - напишите в
            поддержку.
          </AccordionDetails>
        </Accordion>
        <hr className={styles.divider} />
        <Accordion
          className={styles.accordion}
          expanded={expanded === 4}
          onChange={() => handleChange(4)}
        >
          <AccordionSummary
            className={styles.summary}
            expandIcon={
              <Icon
                width={20}
                icon={
                  expanded === 4
                    ? "mingcute:minimize-line"
                    : "mingcute:add-line"
                }
              />
            }
          >
            <h6>Подписка</h6>
          </AccordionSummary>
          <AccordionDetails className={styles.details}>
            В сервисе аккаунты бывают обычными и с премиум-подпиской . На
            бесплатном типе аккаунта вы имеете все функции, закрывающие базовые
            потребности любого трейдера, а с премиум-подпиской вы получаете
            больше удобства в работе и все возможности дневника. Подробнее об
            этом читайте
          </AccordionDetails>
        </Accordion>
      </section> */}
    </>
  );
}
