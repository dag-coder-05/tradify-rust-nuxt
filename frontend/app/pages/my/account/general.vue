<script setup>
// import FloatLabel from "primevue/float-label";
// import IconField from "primevue/iconfield";
// import InputIcon from "primevue/inputicon";
// import InputText from "primevue/inputtext";

import { ref, inject } from "vue";

import toaster from "~/utils/toaster";

import "~/assets/text-field.css";

const config = useRuntimeConfig();
const user = inject("user");

const loading = ref(false);
const errors = ref({});

function onSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);

  const name = formData.get("name");
  const _public = formData.get("public");

  loading.value = true;

  fetch(
    config.public.backend +
      "/interface/users/social" +
      `?name=${name}&public=${_public}`,
    {
      method: "PATCH",
      credentials: "include",
    },
  ).then((res) => {
    loading.value = false;

    if (res.status === 204) {
      toaster("success", "Изменения сохранены");

      user.value.name = name;
      user.value.public = _public;
    } else if (res.status === 409) {
      errors.value = {
        public: "Такое публичное имя уже существует",
      };
    } else {
      res.json().then((json) => (errors.value = json));
    }
  });
}
</script>

<template>
  <div :class="$style.flex">
    <div :class="['card', $style.view]">
      <Avatar :class="$style.avatar">
        {{ user.name?.charAt(0) }}
      </Avatar>
      <h6>{{ user.name }}</h6>
    </div>
    <form @submit="onSubmit" :class="['card', $style.form]">
      <div :class="$style.stack">
        <div class="text-field">
          <input
            id="name"
            name="name"
            class="text-input"
            required
            autocomplete="off"
            :maxlength="100"
            :value="user.name"
          />
          <label for="name" class="float-label">Имя</label>
        </div>
        <div class="text-field">
          <input
            id="public"
            name="public"
            class="text-input"
            autocomplete="off"
            :maxlength="100"
            :value="user.public"
          />
          <label for="public" class="float-label">Публичное имя</label>
          <IconButton type="button" class="end-adornment">
            <Icon name="solar:copy-bold-duotone" :size="24" />
          </IconButton>
        </div>
        <div class="text-field">
          <input
            id="email"
            name="email"
            class="text-input"
            disabled
            :value="user.email"
          />
          <label for="name" class="float-label">Email</label>
        </div>
        <!-- <div>
          <FloatLabel variant="on">
            <InputText
              id="name"
              name="name"
              autocomplete="off"
              :invalid="!!errors.name"
              :default-value="user.name"
              @input="errors.name = ''"
            />
            <label for="name">Имя пользователя</label>
          </FloatLabel>
          <div v-if="errors.name" class="invalid-text">
            {{ errors.name }}
          </div>
        </div>
        <div>
          <FloatLabel variant="on">
            <IconField>
              <InputText
                id="public"
                name="public"
                placeholder
                autocomplete="off"
                :invalid="!!errors.public"
                :default-value="user.public"
                @input="errors.public = ''"
              />
              <InputIcon>
                <IconButton type="button">
                  <Icon name="solar:copy-bold-duotone" :size="24" />
                </IconButton>
              </InputIcon>
            </IconField>
            <label for="public">Публичное имя</label>
          </FloatLabel>
          <div v-if="errors.public" class="invalid-text">
            {{ errors.public }}
          </div>
        </div>
        <FloatLabel variant="on">
          <InputText
            id="email"
            name="email"
            disabled
            autocomplete="on"
            :default-value="user.email"
          />
          <label for="email">Эл. почта</label>
        </FloatLabel> -->
      </div>
      <div :class="[$style.note, 'caption']">
        <Icon name="solar:info-circle-bold" :size="16" />
        При необходимости сменить почту, обратитесь в службу поддержки.
      </div>
      <LoadingButton :class="$style.save" :loading="loading">
        Сохранить
      </LoadingButton>
    </form>
  </div>
</template>

<style module>
.flex {
  gap: 24px;
  display: flex;
  flex-flow: wrap;
}

.view {
  display: flex;
  flex-basis: 30%;
  align-items: center;
  flex-direction: column;
}

.avatar {
  width: 126px;
  height: 126px;
  font-size: 3.5rem;
  margin-top: 24px;
  margin-left: 8px;
  margin-bottom: 24px;
}

.form {
  flex-basis: 60%;
}

.stack {
  gap: 24px 16px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  --p-parent-background: var(--background-paper);
}

.note {
  gap: 4px;
  color: var(--text-secondary);
  display: flex;
  margin-top: 10px;
  margin-left: 2px;
}

.save {
  display: flex;
  margin-top: 24px;
  margin-left: auto;
}
</style>
