<script setup>
definePageMeta({
  layout: "auth",
});

useHead({
  title: "Регистрация | Tradify",
});

import { ref } from "vue";

import "~/assets/text-field.css";

const config = useRuntimeConfig();
const router = useRouter();

const loading = ref(false);
const alert = ref(false);
const error = ref(false);
const show = ref(false);

function onSubmit(e) {
  e.preventDefault();

  loading.value = true;

  const form = new FormData(e.target);

  fetch(config.public.backend + "/auth/register", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
    }),
  })
    .finally(() => (loading.value = false))
    .then((res) => {
      if (res.status === 201) {
        progress();
        router.push("/my/overview");
      } else {
        error.value = true;
      }
    })
    .catch(() => (alert.value = true));
}
</script>

<template>
  <h5>Регистрация в Tradify</h5>
  <p :class="[$style.question, 'body2']">
    Уже есть аккаунт?
    <NuxtLink to="/login" :class="$style.link" @click="progress()">
      Войти
    </NuxtLink>
  </p>
  <form @submit="onSubmit" :class="$style.form">
    <div v-if="alert" :class="$style.alert">
      <Icon name="solar:danger-bold" :size="24" :class="$style.icon" />
      <p class="body2">Проверьте правильность введённых данных.</p>
    </div>
    <div class="text-field">
      <input
        id="name"
        name="name"
        class="text-input"
        required
        :maxlength="100"
      />
      <label for="name" class="float-label">Имя</label>
    </div>
    <div class="text-field">
      <input
        id="email"
        type="email"
        name="email"
        required
        autocomplete="email"
        :class="['text-input', { 'invalid-input': alert }]"
      />
      <label for="email" class="float-label">Email</label>
      <div v-if="error" class="invalid-text">
        Пользователь с таким email уже существует
      </div>
    </div>
    <div class="text-field">
      <input
        id="new-password"
        name="password"
        class="text-input"
        required
        placeholder="8+ символов"
        autocomplete="new-password"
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
    <LoadingButton :class="$style.large" :loading>
      Создать аккаунт
    </LoadingButton>
    <p :class="[$style.condition, 'caption']">
      Создавая аккаунт, вы соглашаетесь с
      <a href="/policy" target="_blank" :class="$style.policy">
        Политикой конфиденциальности </a
      >.
    </p>
  </form>
  <div :class="$style.divider">
    <span :class="[$style.or, 'overline']">ИЛИ</span>
  </div>
  <div :class="$style.providers">
    <IconButton>
      <Icon name="material-icon-theme:google" :size="22" />
    </IconButton>
    <IconButton>
      <Icon name="material-icon-theme:google" :size="22" />
    </IconButton>
  </div>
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

.form > * {
  margin-top: 24px;

  --p-parent-background: var(--background-default);
}

.large {
  width: 100%;
  height: 48px;
  font-size: 0.9375rem;
}

.condition {
  color: var(--text-secondary);
  text-align: center;
}

.policy {
  color: var(--text-primary);
  text-decoration: underline var(--text-secondary);
}
.policy:hover {
  text-decoration-color: var(--text-primary);
}

.divider {
  display: flex;
  margin-block: 24px;
}
.divider::before,
.divider::after {
  width: 100%;
  content: "";
  align-self: center;
  border-top: 1px dashed #919eab33;
}

.or {
  color: var(--text-disabled);
  padding-inline: 8px;
}

.providers {
  gap: 12px;
  display: flex;
  justify-content: center;
}
</style>
