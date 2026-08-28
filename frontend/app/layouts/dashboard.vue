<script setup>
import Popover from "primevue/popover";

import { Toaster } from "vue-sonner";
import { sha256 } from "js-sha256";
import { motion } from "motion-v";

import "~/assets/popover.css";
import "~/assets/sonner.css";

const config = useRuntimeConfig();
const router = useRouter();

const user = ref({});
const op = ref();

provide("user", user);

onMounted(() => {
  fetch(config.public.backend + "/resources/user", {
    credentials: "include",
  }).then((res) => {
    if (res.status === 200) {
      res.json().then((json) => {
        user.value = json;
        user.value.welcome = localStorage.getItem("welcome");

        json.keys.forEach((key) => {
          const params = `startTime=${key.sync}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

          switch (key.eid) {
            case 0:
              fetch(
                "https://fapi.binance.com/fapi/v1/userTrades?" +
                  params +
                  "&signature=" +
                  sha256.hmac(key.secret, params),
                {
                  headers: {
                    "X-MBX-APIKEY": key.public,
                  },
                },
              ).then((res) =>
                res.json().then((json) => {
                  if (json.length !== key.fills.length) {
                    fetch(config.public.backend + "/interface/keys/sync", {
                      method: "PATCH",
                      credentials: "include",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        ids: [key.id],
                      }),
                    }).then((res) => res.json().then((json) => {}));
                  }
                }),
              );

              break;

            case 1:
              break;

            case 2:
              break;

            case 3:
              fetch(
                "https://demo-fapi.binance.com/fapi/v1/userTrades?" +
                  params +
                  "&signature=" +
                  sha256.hmac(key.secret, params),
                {
                  headers: {
                    "X-MBX-APIKEY": key.public,
                  },
                },
              ).then((res) =>
                res.json().then((json) => {
                  if (json.length !== key.fills.length) {
                    fetch(config.public.backend + "/interface/keys/sync", {
                      method: "PATCH",
                      credentials: "include",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        ids: [key.id],
                      }),
                    }).then((res) => res.json().then((json) => {}));
                  }
                }),
              );

              break;
          }
        });
      });
    } else {
      router.replace("/login");
    }
  });
});

function onSignout() {
  fetch(config.public.backend + "/auth/logout", {
    method: "POST",
    credentials: "include",
  }).then((res) => {
    if (res.status === 200) {
      progress();
      router.push("/login");
    }
  });
}
</script>

<template>
  <div class="sidebar">
    <Logo class="logo" />
    <nav class="nav">
      <div class="header">НАВИГАЦИЯ</div>
      <NuxtLink
        to="/my/overview"
        :class="['button-root', 'link']"
        @click="progress()"
      >
        <div class="mask" style="--i: url(/overview.svg)" />
        Главная
      </NuxtLink>
      <NuxtLink
        to="/my/trades"
        :class="['button-root', 'link']"
        @click="progress()"
      >
        <div class="mask" style="--i: url(/trades.svg)" />
        Сделки
      </NuxtLink>
      <NuxtLink
        to="/my/journal"
        :class="['button-root', 'link']"
        @click="progress()"
      >
        <div class="mask" style="--i: url(/journal.svg)" />
        Журнал
      </NuxtLink>
    </nav>
    <div class="help">
      <NuxtImg src="/docs.svg" alt="docs" width="200" height="150" />
      <h6 :class="['hello', 'subtitle1']">Привет 👋</h6>
      <p :class="['question', 'body2']">Нужна помощь?</p>
      <NuxtLink
        to="/faq"
        no-prefetch
        :class="['button-root', 'faq-link']"
        @click="progress()"
      >
        FAQ
      </NuxtLink>
    </div>
  </div>
  <Appbar class="appbar">
    <Settings />
    <Avatar class="avatar" @click="op.toggle($event)">
      {{ user.name?.charAt(0) }}
    </Avatar>
    <Popover ref="op">
      <template #container>
        <NuxtLink to="/my/account/general" class="user" @click="progress()">
          <h6 :class="['subtitle2', 'text']">{{ user?.name }}</h6>
          <p :class="['body2', 'text', 'email']">{{ user?.email }}</p>
        </NuxtLink>
        <div class="divider" />
        <button :class="['button-root', 'signout']" @click="onSignout">
          <Icon name="line-md:logout" :size="20" class="start-icon" />
          Выйти
        </button>
      </template>
    </Popover>
  </Appbar>
  <main class="main">
    <ClientOnly>
      <motion.div
        :key="$route.path.split('/')[2]"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :transition="{ duration: 0.25, ease: 'easeInOut' }"
      >
        <slot />
      </motion.div>
    </ClientOnly>
  </main>
  <Toaster
    position="top-right"
    :visible-toasts="4"
    :expand="true"
    :toast-options="{ unstyled: true }"
  />
</template>

<style>
.sidebar {
  width: 280px;
  height: 100%;
  display: flex;
  position: fixed;
  border-right: 1px solid #919eab14;
  flex-direction: column;
}

.logo {
  margin-top: 20px;
  margin-left: 28px;
  margin-bottom: 10px;
}

.nav {
  padding-left: 16px;
  padding-right: 16px;
}

.header {
  color: var(--text-disabled);
  font-size: 0.6875rem;
  font-weight: 700;
  padding-top: 16px;
  padding-left: 12px;
  padding-bottom: 8px;
}

.link {
  color: var(--text-secondary);
  height: 48px;
  display: flex;
  font-weight: 500;
  align-items: center;
  margin-bottom: 4px;
  justify-content: start;
}
.link:hover {
  background-color: #919eab14;
}

.link.router-link-active {
  color: light-dark(#0c68e9, #6bb1f8);
  font-weight: 600;
  background-color: #0c68e914;
}

.mask {
  mask: var(--i) center center / contain no-repeat;
  width: 24px;
  height: 24px;
  margin-right: 12px;
  background-color: currentColor;
}

.help {
  margin: auto 40px 40px 40px;
  text-align: center;
}

.hello {
  margin-top: 40px;
  margin-bottom: 6px;
}

.question {
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.faq-link {
  width: 64px;
  color: #fff;
  display: block;
  box-shadow: 0 8px 16px 0 #8e33ff3d;
  margin-left: auto;
  margin-right: auto;
  background-color: #5119b7;
}

/*  */

.appbar {
  display: flex;
  margin-left: 280px;
  align-items: center;
  padding-right: 32px;
  justify-content: end;
}

.avatar {
  width: 36px;
  height: 36px;
  font-size: 1.25rem;
  margin-left: 8px;
}

.main {
  margin: 8px 40px 64px 320px;
}

@media (width < 1200px) {
  .sidebar {
    display: none;
  }
  .main {
    margin-left: 40px;
  }
  .appbar {
    margin-left: 0;
  }
}

/*  */

.user {
  display: block;
  padding: 6px 8px;
  transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  margin-bottom: 8px;
  border-radius: 6px;
}
.user:hover {
  background-color: #919eab14;
}

.text {
  overflow: hidden;
  text-overflow: ellipsis;
}

.email {
  color: var(--text-secondary);
  margin-top: 4px;
}

.signout {
  width: 100%;
  color: #ff5630;
  display: flex;
  margin-top: 8px;
  align-items: center;
  border-radius: 6px;
}
.signout:hover {
  background-color: #ff563014;
}
</style>
