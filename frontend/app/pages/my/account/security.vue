<script setup>
// import FloatLabel from "primevue/float-label";
// import InputText from "primevue/inputtext";

import { ref, inject } from "vue";

import toaster from "~/utils/toaster";

import "~/assets/text-field.css";

const config = useRuntimeConfig();

const user = inject("user");

const loading = ref(false);
const alert = ref(false);
const show = ref(false);

function onSubmit(e) {
  e.preventDefault();

  loading.value = true;

  const formData = new FormData(e.target);

  const password = formData.get("new-password");

  fetch(
    config.public.backend +
      "/interface/users/password" +
      `?password=${formData.get("reset-password")}&value=${password}`,
    {
      method: "PATCH",
      credentials: "include",
    },
  ).then((res) => {
    loading.value = false;

    if (res.status === 204) {
      toaster("success", "Изменения сохранены");
      user.value.password = password;
    } else {
      alert.value = true;
    }
  });
}
</script>

<template>
  <div :class="['card', $style.card]">
    <h6>Изменение пароля</h6>
    <form :class="$style.form" @submit="onSubmit">
      <div class="text-field">
        <input
          id="reset-password"
          name="reset-password"
          class="text-input"
          required
          autocomplete="current-password"
          :type="show ? 'text' : 'password'"
          :class="{ 'invalid-input': alert }"
          :maxlength="100"
        />
        <label for="reset-password" class="float-label">Текущий пароль</label>
        <IconButton type="button" class="end-adornment" @click="show = !show">
          <Icon
            :name="show ? 'solar:eye-bold' : 'solar:eye-closed-bold-duotone'"
            :size="24"
          />
        </IconButton>
      </div>
      <span v-if="alert" class="invalid-text">Неверный пароль</span>
      <div class="text-field">
        <input
          id="new-password"
          name="new-password"
          class="text-input"
          required
          placeholder="8+ символов"
          autocomplete="new-password"
          :type="show ? 'text' : 'password'"
          :maxlength="100"
        />
        <label for="new-password" class="float-label">Новый пароль</label>
        <IconButton type="button" class="end-adornment" @click="show = !show">
          <Icon
            :name="show ? 'solar:eye-bold' : 'solar:eye-closed-bold-duotone'"
            :size="24"
          />
        </IconButton>
      </div>
      <LoadingButton :class="$style.save" :loading="loading">
        Сохранить
      </LoadingButton>
    </form>
  </div>
</template>

<style module>
.card {
  max-width: 860px;

  --p-parent-background: var(--background-paper);
}

.form > div {
  margin-top: 24px;
}

.save {
  display: flex;
  margin-top: 24px;
  margin-left: auto;
}
</style>
