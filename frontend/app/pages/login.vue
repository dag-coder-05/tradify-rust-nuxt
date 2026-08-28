<script setup>
definePageMeta({
  layout: "auth",
});

useHead({
  title: "Вход | Tradify",
});

import { ref } from "vue";

import "~/assets/text-field.css";

const config = useRuntimeConfig();
const router = useRouter();

const loading = ref(false);
const alert = ref(false);
const show = ref(false);

function onSubmit(e) {
  e.preventDefault();

  loading.value = true;

  const form = new FormData(e.target);

  fetch(config.public.backend + "/auth/login", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: form.get("email"),
      password: form.get("password"),
    }),
  })
    .finally(() => (loading.value = false))
    .then((res) => {
      if (res.status === 200) {
        progress();
        router.push("/my/overview");
      } else {
        alert.value = true;
      }
    })
    .catch(() => console.log("СЕРВЕР УПАЛ"));
}
</script>

<template>
  <h5>Вход в Tradify</h5>
  <p :class="[$style.question, 'body2']">
    Новый пользователь?
    <NuxtLink to="/register" :class="$style.link" @click="progress()">
      Создать аккаунт
    </NuxtLink>
  </p>
  <form @submit="onSubmit" :class="$style.form">
    <div v-if="alert" :class="$style.alert">
      <Icon name="solar:danger-bold" :size="24" :class="$style.icon" />
      <p class="body2">Проверьте правильность введённых данных.</p>
    </div>
    <div class="text-field">
      <input id="email" type="email" name="email" class="text-input" required />
      <label for="email" class="float-label">Email</label>
    </div>
    <div class="text-field">
      <input
        id="password"
        name="password"
        class="text-input"
        required
        :type="show ? 'text' : 'password'"
        :maxlength="100"
      />
      <label for="password" class="float-label">Пароль</label>
      <IconButton type="button" class="end-adornment" @click="show = !show">
        <Icon
          :name="show ? 'solar:eye-bold' : 'solar:eye-closed-bold-duotone'"
          :size="24"
        />
      </IconButton>
    </div>
    <NuxtLink to="/reset" :class="[$style.help, 'body2']">
      Забыли пароль?
    </NuxtLink>
    <LoadingButton :class="$style.large">Войти</LoadingButton>
  </form>
</template>

<style module>
.question {
  color: var(--text-secondary);
  margin-top: 12px;
  margin-bottom: 40px;
}

.link {
  color: #0c68e9;
  font-weight: 600;
}
.link:hover {
  text-decoration: underline;
}

.form {
  gap: 24px;
  display: flex;
  flex-direction: column;

  --p-parent-background: var(--background-default);
}

.large {
  height: 48px;
  font-size: 0.9375rem;
}

.alert {
  gap: 12px;
  color: #ffe9d5;
  height: 50px;
  display: flex;
  padding: 6px 16px;
  align-items: center;
  border-radius: 8px;
  background-color: #7a0916;
}

.icon {
  color: #ffac82;
}

.help {
  color: #00b8d9;
  margin-left: auto;
}
.help:hover {
  text-decoration: underline;
}
</style>
