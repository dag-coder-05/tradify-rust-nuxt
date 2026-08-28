<script setup>
import Drawer from "primevue/drawer";

import { ref } from "vue";

import "~/assets/drawer.css";

const visible = ref(false);

function setMode(mode) {
  document.documentElement.style.colorScheme = mode;
}
</script>

<template>
  <IconButton :class="[$style.spinner, $attrs.class]" @click="visible = true">
    <Icon name="solar:settings-bold-duotone" :size="24" />
  </IconButton>
  <Drawer v-model:visible="visible" position="right" :modal="false">
    <template #container="{ closeCallback }">
      <div :class="$style.header">
        <h6 :class="$style.h6">Настройки</h6>
        <IconButton @click="closeCallback()" :class="$style.action">
          <Icon name="solar:restart-bold" :size="20" />
        </IconButton>
        <IconButton @click="closeCallback()" :class="$style.action">
          <Icon name="mingcute:close-line" :size="20" />
        </IconButton>
      </div>
      <div :class="$style.item">
        <span :class="$style.title">Тема</span>
        <div :class="$style.box">
          <button
            :class="[$style.button, $style.light]"
            @click="setMode('light')"
          >
            <svg
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
            >
              <path
                d="M11.9998 18.1111C15.3749 18.1111 18.1109 15.3751 18.1109 12C18.1109 8.62495 15.3749 5.88892 11.9998 5.88892C8.62471 5.88892 5.88867 8.62495 5.88867 12C5.88867 15.3751 8.62471 18.1111 11.9998 18.1111Z"
                fill="currentColor"
              />
              <g opacity="0.4">
                <path
                  d="M10.1667 2.83333C10.1667 1.78189 10.8396 1.00805 11.891 1.00039C11.9266 1.00013 11.9629 1 12 1C12.0371 1 12.0734 1.00013 12.109 1.00039C13.1604 1.00805 13.8333 1.78189 13.8333 2.83333C13.8333 3.88481 13.1604 4.6586 12.109 4.6663C12.0734 4.66654 12.0371 4.66667 12 4.66667C11.9629 4.66667 11.9266 4.66654 11.891 4.6663C10.8396 4.6586 10.1667 3.88475 10.1667 2.83333Z"
                  fill="currentColor"
                />
                <path
                  d="M10.1667 21.1667C10.1667 22.2181 10.8396 22.9919 11.891 22.9996C11.9266 22.9999 11.9629 23 12 23C12.0371 23 12.0734 22.9999 12.109 22.9996C13.1604 22.9919 13.8333 22.2181 13.8333 21.1667C13.8333 20.1152 13.1604 19.3414 12.109 19.3337C12.0734 19.3335 12.0371 19.3333 12 19.3333C11.9629 19.3333 11.9266 19.3335 11.891 19.3337C10.8396 19.3414 10.1667 20.1152 10.1667 21.1667Z"
                  fill="currentColor"
                />
                <path
                  d="M17.1855 4.22184C17.9289 3.47836 18.9519 3.40695 19.7008 4.14502C19.7262 4.17002 19.7519 4.19562 19.7782 4.22184C19.8044 4.24806 19.83 4.27384 19.855 4.29921C20.593 5.04806 20.5216 6.07106 19.7782 6.81454C19.0347 7.55802 18.0117 7.62939 17.2628 6.89136C17.2375 6.86636 17.2117 6.84076 17.1855 6.81454C17.1592 6.78832 17.1336 6.76253 17.1086 6.73717C16.3706 5.98832 16.442 4.96532 17.1855 4.22184Z"
                  fill="currentColor"
                />
                <path
                  d="M4.22184 17.1855C3.47836 17.9289 3.40696 18.9519 4.14502 19.7008C4.17002 19.7262 4.19562 19.7519 4.22184 19.7782C4.24806 19.8044 4.27384 19.83 4.29921 19.855C5.04806 20.593 6.07106 20.5216 6.81454 19.7782C7.55802 19.0347 7.62939 18.0117 6.89136 17.2628C6.86636 17.2375 6.84076 17.2117 6.81454 17.1855C6.78832 17.1592 6.76253 17.1336 6.73717 17.1086C5.98832 16.3706 4.96532 16.442 4.22184 17.1855Z"
                  fill="currentColor"
                />
                <path
                  d="M2.83333 13.8333C1.78189 13.8333 1.00805 13.1604 1.00039 12.109C1.00013 12.0734 1 12.0371 1 12C1 11.9629 1.00013 11.9266 1.00039 11.891C1.00805 10.8396 1.78189 10.1667 2.83333 10.1667C3.88475 10.1667 4.6586 10.8396 4.6663 11.891C4.66654 11.9266 4.66667 11.9629 4.66667 12C4.66667 12.0371 4.66654 12.0734 4.6663 12.109C4.6586 13.1604 3.88475 13.8333 2.83333 13.8333Z"
                  fill="currentColor"
                />
                <path
                  d="M21.1667 13.8333C22.2181 13.8333 22.9919 13.1604 22.9996 12.109C22.9999 12.0734 23 12.0371 23 12C23 11.9629 22.9999 11.9266 22.9996 11.891C22.9919 10.8396 22.2181 10.1667 21.1667 10.1667C20.1152 10.1667 19.3414 10.8396 19.3337 11.891C19.3335 11.9266 19.3333 11.9629 19.3333 12C19.3333 12.0371 19.3335 12.0734 19.3337 12.109C19.3414 13.1604 20.1152 13.8333 21.1667 13.8333Z"
                  fill="currentColor"
                />
                <path
                  d="M4.22184 6.81454C3.47836 6.07106 3.40695 5.04806 4.14502 4.29921C4.17002 4.27384 4.19562 4.24806 4.22184 4.22184C4.24806 4.19562 4.27384 4.17002 4.29921 4.14502C5.04806 3.40695 6.07106 3.47836 6.81454 4.22184C7.55802 4.96532 7.62939 5.98832 6.89136 6.73717C6.86636 6.76253 6.84076 6.78832 6.81454 6.81454C6.78832 6.84076 6.76253 6.86636 6.73717 6.89136C5.98832 7.62939 4.96532 7.55802 4.22184 6.81454Z"
                  fill="currentColor"
                />
                <path
                  d="M17.1855 19.7782C17.9289 20.5216 18.9519 20.593 19.7008 19.855C19.7262 19.83 19.7519 19.8044 19.7782 19.7782C19.8044 19.7519 19.83 19.7262 19.855 19.7008C20.593 18.9519 20.5216 17.9289 19.7782 17.1855C19.0347 16.442 18.0117 16.3706 17.2628 17.1086C17.2375 17.1336 17.2117 17.1592 17.1855 17.1855C17.1592 17.2117 17.1336 17.2375 17.1086 17.2628C16.3706 18.0117 16.442 19.0347 17.1855 19.7782Z"
                  fill="currentColor"
                />
              </g>
            </svg>
          </button>
          <button
            :class="[$style.button, $style.dark]"
            @click="setMode('dark')"
          >
            <svg
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
            >
              <path
                opacity="0.4"
                d="M16.9462 11.0863C16.9759 11.0874 17.0055 11.0886 17.035 11.0898C20.1966 11.2176 22.5 13.3358 22.5 16.5C22.5 19.6642 20.1966 21.7824 17.035 21.9102C15.7057 21.9639 14.0498 22 12 22C9.9502 22 8.2943 21.9639 6.965 21.9102C3.80337 21.7824 1.5 19.6642 1.5 16.5C1.5 14.0317 2.90165 12.1999 5.019 11.4529C5.2406 8.2951 7.3872 6.02435 10.6413 6.00125C10.7585 6.00045 10.878 6 11 6C11.122 6 11.2415 6.00045 11.3587 6.00125C14.4855 6.02345 16.5897 8.1208 16.9462 11.0863Z"
                fill="currentColor"
              />
              <path
                d="M19.2407 2.28853C19.5263 2.12002 19.5419 1.62921 19.2169 1.57222C18.1306 1.38179 16.9755 1.56344 15.9464 2.17059C14.4123 3.07575 13.5394 4.70186 13.501 6.38837C15.4283 7.12677 16.6785 8.86242 16.9459 11.0863L17.0347 11.0898C17.7391 11.1183 18.401 11.2456 19.0042 11.4612C19.6324 11.3806 20.2555 11.1732 20.8383 10.8294C21.8673 10.2222 22.5988 9.2907 22.9806 8.23415C23.0948 7.918 22.6711 7.6864 22.3855 7.8549C20.8813 8.74235 18.958 8.2157 18.0896 6.6786C17.2212 5.1415 17.7366 3.17599 19.2407 2.28853Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
      <!--       
      <div :class="$style.item">
        <span :class="$style.title">Layout</span>
        <div :class="$style.box">
          <button :class="$style.button">
            <svg
              focusable="false"
              aria-hidden="true"
              viewBox="0 0 86 64"
              width="86"
              height="64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="disabled"
            >
              <g clip-path="url(#clip0_1153_603)">
                <mask id="path-2-inside-1_1153_603" fill="white">
                  <path d="M0 0H32V64H0V0Z"></path>
                </mask>
                <path
                  d="M31 0V64H33V0H31Z"
                  fill="currentColor"
                  fill-opacity="0.08"
                  mask="url(#path-2-inside-1_1153_603)"
                ></path>
                <circle
                  opacity="0.8"
                  cx="11"
                  cy="11"
                  r="5"
                  fill="currentColor"
                ></circle>
                <rect
                  opacity="0.48"
                  x="6"
                  y="20"
                  width="20"
                  height="4"
                  rx="2"
                  fill="currentColor"
                ></rect>
                <rect
                  opacity="0.24"
                  x="6"
                  y="28"
                  width="14"
                  height="4"
                  rx="2"
                  fill="currentColor"
                ></rect>
                <rect
                  opacity="0.2"
                  x="36"
                  y="4"
                  width="46"
                  height="56"
                  rx="8"
                  fill="currentColor"
                ></rect>
              </g>
              <defs>
                <clipPath id="clip0_1153_603">
                  <path
                    d="M0 12C0 5.37258 5.37258 0 12 0H74C80.6274 0 86 5.37258 86 12V52C86 58.6274 80.6274 64 74 64H12C5.37258 64 0 58.6274 0 52V12Z"
                    fill="white"
                  ></path>
                </clipPath>
              </defs>
            </svg>
          </button>
          <button :class="$style.button">
            <svg
              focusable="false"
              viewBox="0 0 86 64"
              width="86"
              height="64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1153_596)">
                <mask id="path-2-inside-1_1153_596" fill="white">
                  <path d="M0 0H86V22H0V0Z"></path>
                </mask>
                <path
                  d="M86 21H0V23H86V21Z"
                  fill="currentColor"
                  fill-opacity="0.08"
                  mask="url(#path-2-inside-1_1153_596)"
                ></path>
                <circle
                  opacity="0.8"
                  cx="11"
                  cy="11"
                  r="5"
                  fill="currentColor"
                ></circle>
                <rect
                  opacity="0.48"
                  x="20"
                  y="9"
                  width="16"
                  height="4"
                  rx="2"
                  fill="currentColor"
                ></rect>
                <rect
                  opacity="0.24"
                  x="40"
                  y="9"
                  width="10"
                  height="4"
                  rx="2"
                  fill="currentColor"
                ></rect>
                <rect
                  opacity="0.2"
                  x="4"
                  y="26"
                  width="78"
                  height="34"
                  rx="8"
                  fill="currentColor"
                ></rect>
              </g>
              <defs>
                <clipPath id="clip0_1153_596">
                  <path
                    d="M0 12C0 5.37258 5.37258 0 12 0H74C80.6274 0 86 5.37258 86 12V52C86 58.6274 80.6274 64 74 64H12C5.37258 64 0 58.6274 0 52V12Z"
                    fill="white"
                  ></path>
                </clipPath>
              </defs>
            </svg>
          </button>
          <button :class="$style.button">
            <svg
              focusable="false"
              viewBox="0 0 86 64"
              width="86"
              height="64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1153_589)">
                <mask id="path-2-inside-1_1153_589" fill="white">
                  <path d="M0 0H22V64H0V0Z"></path>
                </mask>
                <path
                  d="M21 0V64H23V0H21Z"
                  fill="currentColor"
                  fill-opacity="0.08"
                  mask="url(#path-2-inside-1_1153_589)"
                ></path>
                <circle
                  opacity="0.8"
                  cx="11"
                  cy="11"
                  r="5"
                  fill="currentColor"
                ></circle>
                <rect
                  opacity="0.48"
                  x="6"
                  y="20"
                  width="10"
                  height="4"
                  rx="2"
                  fill="currentColor"
                ></rect>
                <rect
                  opacity="0.24"
                  x="6"
                  y="28"
                  width="10"
                  height="4"
                  rx="2"
                  fill="currentColor"
                ></rect>
                <rect
                  opacity="0.2"
                  x="26"
                  y="4"
                  width="56"
                  height="56"
                  rx="8"
                  fill="currentColor"
                ></rect>
              </g>
              <defs>
                <clipPath id="clip0_1153_589">
                  <path
                    d="M0 12C0 5.37258 5.37258 0 12 0H74C80.6274 0 86 5.37258 86 12V52C86 58.6274 80.6274 64 74 64H12C5.37258 64 0 58.6274 0 52V12Z"
                    fill="white"
                  ></path>
                </clipPath>
              </defs>
            </svg>
          </button>
        </div>
      </div>
       -->
    </template>
  </Drawer>
</template>

<style module>
.spinner {
  animation: spinner 7s linear infinite;
}

.header {
  display: flex;
  align-items: center;
}

.h6 {
  flex-grow: 1;
}

.action {
  height: 36px;
}

.item {
  border: 1px solid #919eab1f;
  padding: 32px 16px 16px;
  position: relative;
  margin-top: 20px;
  border-radius: 16px;
  flex-direction: column;
}

.title {
  top: -12px;
  color: var(--background-paper);
  position: absolute;
  font-size: 13px;
  font-weight: 600;
  line-height: 22px;
  padding-left: 10px;
  padding-right: 10px;
  border-radius: 16px;
  background-color: var(--text-primary);
}

.box {
  gap: 12px;
  display: flex;
}

.button {
  width: 100%;
  height: 85px;
  border-radius: 8px;
}

.light {
  color: light-dark(#ffab00, #637381);
  box-shadow: -8px 8px 20px -4px light-dark(#919eab1f, transparent);
  background-color: light-dark(#fff, transparent);
}

.dark {
  color: light-dark(#919eab, #0c68e9);
  box-shadow: -8px 8px 20px -4px light-dark(transparent, #0000001f);
  background-color: light-dark(transparent, #1c252e);
}

@keyframes spinner {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
