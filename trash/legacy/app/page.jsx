import Settings from "#/shared/settings";
import Header from "#/shared/appbar";
import BLink from "#/shared/b-link";
import Logo from "#/shared/logo";

import styles from "./page.module.css";

export const metadata = {
  title: "Tradify — современный дневник трейдера",
};

import ButtonBase from "@mui/material/ButtonBase";

export default function Landing() {
  return (
    <>
      <Header>
        <Logo />
        <div className={styles.grow} />
        <nav className={styles.nav + " " + "subtitle2"}>
          {/* <NavLinks /> */}
        </nav>
        <div className={styles.actions}>
          <Settings />
          <ButtonBase href="/login" className="outlined" LinkComponent={BLink}>
            Войти
          </ButtonBase>
          <ButtonBase
            href="/register"
            className="contained"
            LinkComponent={BLink}
          >
            Создать аккаунт
          </ButtonBase>
        </div>
      </Header>
      <main>
        <section className={styles.section + " " + styles.static}>
          {/* <div className={styles.container + " " + styles.hero}>
            <h1 className={styles.h1}>
              <span className={styles.h1_shadow}>Начните свою</span>
              торговлю с<span className={styles.h1_span}>Tradify</span>
            </h1>
            <p className={styles.hero_p + " " + "body2"}>
              Криптовалютный дневник трейдера, предназначенный для улучшения
              стратегии вашей торговли. Регистрируйтесь, подключайте криптобиржи
              и ведите детальный журнал сделок – всё в одном месте для успешного
              трейдинга.
            </p>
            <div className={styles.actions}>
              <Link href="/my/overview">
                <ButtonBase className={styles.large_button + " " + styles.panel}>
                  <Icon
                    width={24}
                    icon="iconoir:flash"
                    className={styles.actions_icon}
                  />
                  <span>
                    Панель управления
                    <small className={styles.small}>v0.1.0</small>
                  </span>
                </ButtonBase>
              </Link>
              <a href="https://t.me/tradifyy" target="_blank" rel="noopener">
                <ButtonBase className={styles.large_button + " " + styles.telegram}>
                  <Icon
                    width={20}
                    icon="uim:telegram-alt"
                    className={styles.actions_icon}
                  />
                  Telegram
                </ButtonBase>
              </a>
            </div>
            <div className={styles.exchanges}>
              <span className={styles.exchanges_span + " " + "overline"}>
                ПОДХОДИТ ДЛЯ
              </span>
              <div className={styles.exchanges_stack}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.binance}
                  viewBox="0 0 4010 1024"
                  width={100}
                >
                  <path
                    fill="currentColor"
                    d="M1443.84 511.573333h-188.416V115.370667h184.32c81.237333 0 130.773333 40.576 130.773333 102.314666v1.621334c0 44.672-23.552 69.845333-51.968 85.248 45.482667 17.877333 73.898667 43.861333 73.898667 97.450666v0.853334c-0.853333 73.045333-59.306667 108.8-148.608 108.8z m38.954667-279.338666c0-25.984-20.266667-40.576-56.832-40.576h-86.058667v83.626666h80.384c38.144 0 62.506667-12.16 62.506667-42.24v-0.810666z m22.741333 159.146666c0-26.752-19.456-43.008-64.128-43.008h-101.546667V435.2h103.978667c38.144 0 61.696-13.781333 61.696-43.008v-0.853333z m181.930667 120.234667V115.328h86.869333v396.288H1687.466667z m481.536 0l-191.658667-251.733333v251.733333h-86.058667V115.328h80.384l185.941334 244.394667V115.328h86.101333v396.288h-74.709333z m466.133333 0l-36.565333-88.533333h-167.253334l-35.754666 88.533333h-89.344l169.728-399.573333h80.384l170.538666 399.573333h-91.733333zM2514.944 217.6l-52.778667 128.298667h105.557334L2514.944 217.6z m552.96 293.973333l-191.573333-251.733333v251.733333h-86.101334V115.328h80.384l185.941334 244.394667V115.328h86.101333v396.288h-74.709333z m362.24 7.253334c-116.949333 0-203.050667-90.112-203.050667-203.776v-0.853334c0-112.853333 85.290667-204.629333 207.061334-204.629333 74.752 0 119.381333 25.173333 155.946666 60.928L3534.890667 234.666667c-30.890667-27.605333-61.738667-44.629333-101.546667-44.629334-66.56 0-115.285333 55.210667-115.285333 123.434667v0.810667c0 68.181333 47.104 124.245333 115.328 124.245333 45.44 0 73.045333-17.92 103.936-46.293333l55.210666 56.021333c-40.618667 43.050667-86.101333 70.656-162.432 70.656z m232.234667-7.253334V115.328h298.837333V193.28h-211.968v80.384h186.794667v77.952h-186.794667v83.626667h215.210667v76.373333h-302.08z m-1447.893334 160.768h-159.146666v76.330667h141.269333v44.672h-141.312v114.474667h-49.493333v-280.96h208.64v45.482666z m301.226667 113.706667c0 83.626667-47.061333 125.866667-120.96 125.866667-73.088 0-119.381333-42.24-119.381333-123.434667v-161.621333h49.536v159.146666c0 52.010667 26.794667 80.426667 70.656 80.426667s70.656-26.794667 70.656-77.952v-161.621333h49.493333v159.146666z m198.997333 121.770667h-49.536v-234.666667H2575.786667v-45.482667h227.413333v45.482667h-89.344v234.666667h0.810667z m388.949334-121.770667c0 83.626667-47.104 125.866667-121.002667 125.866667-73.088 0-119.338667-42.24-119.338667-123.434667v-161.621333h49.493334v159.146666c0 52.010667 26.837333 80.426667 70.656 80.426667 43.861333 0 70.656-26.794667 70.656-77.952v-161.621333h49.536v159.146666z m265.557333 121.770667l-69.034667-97.450667h-61.696v97.450667H3188.906667v-280.96h125.013333c64.170667 0 103.978667 34.133333 103.978667 89.344 0 46.293333-27.605333 74.666667-66.56 85.248l75.52 106.368h-57.685334z m-58.453333-235.52H3239.253333v94.250666h72.277334c34.901333 0 57.6-18.688 57.6-47.104-0.768-30.848-21.888-47.104-58.453334-47.104z m392.192-0.768h-158.336v73.088h140.501333v43.861333h-140.501333v75.52h160.768v43.818667h-210.346667v-280.96h207.914667v44.672z m185.173333 73.898666c59.306667 14.592 90.112 35.712 90.112 82.816 0 52.778667-41.386667 84.48-99.84 84.48a171.477333 171.477333 0 0 1-116.949333-44.672l30.037333-34.944c26.794667 23.552 53.589333 36.565333 88.490667 36.565334 30.890667 0 49.536-13.824 49.536-35.754667 0-20.266667-11.349333-31.658667-63.317334-43.008-60.117333-14.634667-93.397333-31.701333-93.397333-84.48 0-48.725333 39.808-82.005333 95.829333-82.005333 40.576 0 73.088 12.202667 101.504 34.901333l-26.794666 37.376c-25.173333-18.688-50.346667-29.226667-76.373334-29.226667-29.184 0-45.44 14.592-45.44 33.28 0.810667 21.930667 13.013333 31.658667 66.56 44.672z m-2063.445333-0.853333h-570.026667v47.146667h570.026667v-47.104zM115.328 396.330667L0 511.573333l115.328 115.285334 116.096-115.285334-116.096-115.328z m396.288-164.864l198.101333 198.144 115.328-115.285334-197.333333-198.954666L511.616 0 396.288 115.328 198.144 313.472l115.328 115.285333 198.144-197.333333z m396.245333 164.864l-115.285333 115.328 115.285333 115.285333L1024 511.616l-116.138667-115.328z m-396.245333 396.288l-198.144-198.144-115.328 115.285333 198.144 198.144L511.573333 1024l115.285334-115.328 198.144-198.101333-115.328-116.138667-198.101334 198.144z m0-164.864l116.096-116.096-116.096-115.328-115.328 115.328 115.328 116.096z"
                  ></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.bybit}
                  strokeLinejoin="round"
                  viewBox="0 0 560 400"
                  strokeMiterlimit="2"
                  clipRule="evenodd"
                  fillRule="evenodd"
                  width={100}
                >
                  <path
                    d="m356.58476344 139.99979h18.59585742v92.51170101h-18.59585742z"
                    fill="currentColor"
                    strokeWidth="4.13793"
                  />
                  <g
                    fill="currentColor"
                    fillRule="nonzero"
                    transform="matrix(4.13793 0 0 4.13793 100 127.586)"
                  >
                    <path d="m9.634 31.998h-9.634v-22.357h9.247c4.494 0 7.112 2.449 7.112 6.28 0 2.48-1.682 4.083-2.846 4.617 1.39.627 3.168 2.04 3.168 5.024 0 4.175-2.94 6.436-7.047 6.436zm-.743-18.462h-4.397v5.149h4.397c1.907 0 2.974-1.036 2.974-2.575 0-1.538-1.067-2.574-2.974-2.574zm.291 9.074h-4.688v5.496h4.688c2.037 0 3.005-1.256 3.005-2.764 0-1.507-.97-2.732-3.005-2.732z" />
                    <path d="m30.388 22.829v9.169h-4.462v-9.169l-6.919-13.188h4.882l4.3 9.012 4.235-9.012h4.881z" />
                    <path d="m50.046 31.998h-9.634v-22.357h9.246c4.494 0 7.113 2.449 7.113 6.28 0 2.48-1.682 4.083-2.846 4.617 1.389.627 3.168 2.04 3.168 5.024 0 4.175-2.941 6.436-7.047 6.436zm-.743-18.462h-4.397v5.149h4.397c1.907 0 2.974-1.036 2.974-2.575 0-1.538-1.067-2.574-2.974-2.574zm.29 9.074h-4.687v5.496h4.687c2.038 0 3.006-1.256 3.006-2.764 0-1.507-.968-2.732-3.006-2.732z" />
                    <path d="m80.986 13.536v18.464h-4.494v-18.464h-6.013v-3.895h16.521v3.895z" />
                  </g>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 157.42708 44.185417"
                  className={styles.okx}
                  width={80}
                >
                  <g transform="translate(-62.058587,-90.445746)">
                    <g
                      fill="currentColor"
                      transform="matrix(0.39972707,0,0,0.34817986,61.931647,90.445746)"
                    >
                      <path
                        id="path839"
                        d="M 115.822,0 H 2.94268 C 2.24645,0 1.57875,0.297103 1.08644,0.825953 0.594137,1.3548 0.317566,2.07208 0.317566,2.81999 V 124.079 c 0,0.748 0.276571,1.466 0.768874,1.995 0.49231,0.528 1.16001,0.825 1.85624,0.825 H 115.822 c 0.697,0 1.364,-0.297 1.857,-0.825 0.492,-0.529 0.769,-1.247 0.769,-1.995 V 2.81999 c 0,-0.74791 -0.277,-1.46519 -0.769,-1.994037 C 117.186,0.297103 116.519,0 115.822,0 Z M 79.0709,81.7797 c 0,0.7479 -0.2766,1.4651 -0.7689,1.994 -0.4923,0.5288 -1.16,0.8259 -1.8562,0.8259 H 42.3193 c -0.6962,0 -1.3639,-0.2971 -1.8562,-0.8259 -0.4923,-0.5289 -0.7689,-1.2461 -0.7689,-1.994 V 45.1198 c 0,-0.7479 0.2766,-1.4652 0.7689,-1.994 0.4923,-0.5289 1.16,-0.826 1.8562,-0.826 h 34.1265 c 0.6962,0 1.3639,0.2971 1.8562,0.826 0.4923,0.5288 0.7689,1.2461 0.7689,1.994 z"
                        fill="currentColor"
                      />
                      <path
                        id="path841"
                        d="m 352.131,42.305 h -34.127 c -1.449,0 -2.625,1.2625 -2.625,2.82 v 36.6598 c 0,1.5574 1.176,2.82 2.625,2.82 h 34.127 c 1.45,0 2.625,-1.2626 2.625,-2.82 V 45.125 c 0,-1.5575 -1.175,-2.82 -2.625,-2.82 z"
                        fill="currentColor"
                      />
                      <path
                        id="path843"
                        d="m 312.763,0.00204468 h -34.126 c -1.45,0 -2.625,1.26255532 -2.625,2.81998532 V 39.4819 c 0,1.5574 1.175,2.82 2.625,2.82 h 34.126 c 1.45,0 2.626,-1.2626 2.626,-2.82 V 2.82203 c 0,-1.55743 -1.176,-2.81998532 -2.626,-2.81998532 z"
                        fill="currentColor"
                      />
                      <path
                        id="path845"
                        d="m 391.529,0.00204468 h -34.127 c -1.449,0 -2.625,1.26255532 -2.625,2.81998532 V 39.4819 c 0,1.5574 1.176,2.82 2.625,2.82 h 34.127 c 1.45,0 2.625,-1.2626 2.625,-2.82 V 2.82203 c 0,-1.55743 -1.175,-2.81998532 -2.625,-2.81998532 z"
                        fill="currentColor"
                      />
                      <path
                        id="path847"
                        d="m 312.763,84.6038 h -34.126 c -1.45,0 -2.625,1.2625 -2.625,2.8199 v 36.6603 c 0,1.557 1.175,2.82 2.625,2.82 h 34.126 c 1.45,0 2.626,-1.263 2.626,-2.82 V 87.4237 c 0,-1.5574 -1.176,-2.8199 -2.626,-2.8199 z"
                        fill="currentColor"
                      />
                      <path
                        id="path849"
                        d="m 391.529,84.6038 h -34.127 c -1.449,0 -2.625,1.2625 -2.625,2.8199 v 36.6603 c 0,1.557 1.176,2.82 2.625,2.82 h 34.127 c 1.45,0 2.625,-1.263 2.625,-2.82 V 87.4237 c 0,-1.5574 -1.175,-2.8199 -2.625,-2.8199 z"
                        fill="currentColor"
                      />
                      <path
                        id="path851"
                        d="m 253.651,0.00204468 h -34.126 c -1.45,0 -2.626,1.26255532 -2.626,2.81998532 V 39.4819 c 0,1.5574 1.176,2.82 2.626,2.82 h 34.126 c 1.45,0 2.625,-1.2626 2.625,-2.82 V 2.82203 c 0,-1.55743 -1.175,-2.81998532 -2.625,-2.81998532 z"
                        fill="currentColor"
                      />
                      <path
                        id="path853"
                        d="m 253.651,84.6038 h -34.126 c -1.45,0 -2.626,1.2625 -2.626,2.8199 v 36.6603 c 0,1.557 1.176,2.82 2.626,2.82 h 34.126 c 1.45,0 2.625,-1.263 2.625,-2.82 V 87.4237 c 0,-1.5574 -1.175,-2.8199 -2.625,-2.8199 z"
                        fill="currentColor"
                      />
                      <path
                        id="path855"
                        d="m 216.888,45.0881 c 0,-0.7479 -0.277,-1.4652 -0.769,-1.994 -0.492,-0.5289 -1.16,-0.826 -1.856,-0.826 H 177.511 V 2.81999 c 0,-0.74791 -0.277,-1.46519 -0.769,-1.994037 C 176.25,0.297103 175.582,0 174.886,0 H 140.76 c -0.697,0 -1.364,0.297103 -1.857,0.825953 -0.492,0.528847 -0.769,1.246127 -0.769,1.994037 V 124.016 c 0,0.748 0.277,1.465 0.769,1.994 0.493,0.529 1.16,0.826 1.857,0.826 h 34.126 c 0.696,0 1.364,-0.297 1.856,-0.826 0.492,-0.529 0.769,-1.246 0.769,-1.994 V 84.5679 h 36.752 c 0.696,0 1.364,-0.2971 1.856,-0.8259 0.492,-0.5289 0.769,-1.2462 0.769,-1.9941 z"
                        fill="currentColor"
                      />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <div className={styles.points}>
              <div
                className={styles.ball}
                style={{
                  transform: "translate(calc(50% - 457px), calc(50% - 259px))",
                }}
              >
                <div
                  className={styles.red + " " + styles.dark_shadow}
                  style={{ "--d": "var(--palette-primary-dark)" }}
                />
              </div>
              <div
                className={styles.ball}
                style={{
                  transform: "translate(calc(50% - 356px), calc(50% + 37px))",
                }}
              >
                <div
                  className={styles.yellow + " " + styles.dark_shadow}
                  style={{ "--d": "var(--palette-warning-dark)" }}
                />
              </div>
              <div
                className={styles.ball}
                style={{
                  transform: "translate(calc(50% + 430px), calc(50% - 160px))",
                }}
              >
                <div
                  className={styles.purple + " " + styles.dark_shadow}
                  style={{ "--d": "var(--palette-secondary-dark)" }}
                />
              </div>
              <div
                className={styles.ball}
                style={{
                  transform: "translate(calc(50% + 332px), calc(50% + 135px))",
                }}
              >
                <div
                  className={styles.blue + " " + styles.dark_shadow}
                  style={{ "--d": "var(--palette-info-dark)" }}
                />
              </div>
              <div
                className={styles.ball}
                style={{
                  transform: "translate(calc(50% + 136px), calc(50% + 332px))",
                }}
              >
                <div
                  className={styles.green + " " + styles.dark_shadow}
                  style={{ "--d": "var(--palette-success-dark)" }}
                />
              </div>
              <svg
                className={styles.grid}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 1440 1080"
              >
                <defs>
                  <radialGradient
                    id="mask_gradient_id"
                    cx={0}
                    cy={0}
                    r={1}
                    gradientTransform="matrix(720 0 0 420 720 560)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity={1} />
                    <stop
                      offset="100%"
                      stopColor="#FFFFFF"
                      stopOpacity="0.08"
                    />
                  </radialGradient>
                  <mask id="mask_id">
                    <ellipse
                      cx="50%"
                      cy="50%"
                      rx="50%"
                      ry="36%"
                      fill="url(#mask_gradient_id)"
                    />
                  </mask>
                </defs>
                <g mask="url(#mask_id)">
                  <path
                    d="M1 41C1 63.0914 18.9086 81 41 81C63.0914 81 81 63.0914 81 41C81 18.9086 63.0914 1 41 1"
                    opacity={1}
                    style={{
                      strokeDasharray: "var(--stroke-dasharray)",
                      stroke: "var(--hero-circle-stroke-color)",
                      strokeWidth: "var(--hero-circle-stroke-width)",
                      transform:
                        "translate(calc(50% - 480px), calc(50% - 80px))",
                    }}
                  />
                  <path
                    d="M1 41C1 63.0914 18.9086 81 41 81C63.0914 81 81 63.0914 81 41C81 18.9086 63.0914 1 41 1"
                    opacity={1}
                    style={{
                      strokeDasharray: "var(--stroke-dasharray)",
                      stroke: "var(--hero-circle-stroke-color)",
                      strokeWidth: "var(--hero-circle-stroke-width)",
                      transform:
                        "translate(calc(50% + 400px), calc(50% + 80px))",
                    }}
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    fill="var(--hero-circle-stroke-color)"
                    r={5}
                    style={{
                      transform:
                        "translate(calc(0% - 200px), calc(0% + 200px))",
                    }}
                  />
                  <path
                    d="M8 0V16M16 8.08889H0"
                    stroke="var(--hero-plus-stroke-color)"
                    opacity={1}
                    pathLength={1}
                    strokeDashoffset="0px"
                    strokeDasharray="1px 1px"
                    style={{
                      transform:
                        "translate(calc(50% - 448px), calc(50% - 128px))",
                    }}
                  />
                  <path
                    d="M8 0V16M16 8.08889H0"
                    stroke="var(--hero-plus-stroke-color)"
                    opacity={1}
                    pathLength={1}
                    strokeDashoffset="0px"
                    strokeDasharray="1px 1px"
                    style={{
                      transform:
                        "translate(calc(50% + 432px), calc(50% + 192px))",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((0 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((1 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((2 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((3 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((4 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((5 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((5 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((4 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((3 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((2 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((1 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1={0}
                    x2="100%"
                    y1="50%"
                    y2="50%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateY(calc(((0 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((0 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((1 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((2 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((3 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((4 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((5 * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((5 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((4 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((3 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((2 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((1 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                  <line
                    x1="50%"
                    x2="50%"
                    y1="0%"
                    y2="100%"
                    strokeOpacity={1}
                    style={{
                      transform:
                        "translateX(calc(((0 * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))",
                      stroke: "var(--hero-line-stroke-color)",
                      strokeDasharray: "var(--stroke-dasharray)",
                      strokeWidth: "var(--hero-line-stroke-width)",
                    }}
                  />
                </g>
              </svg>
              <div className={styles.overlay} />
            </div>
          </div> */}
        </section>
        <section className={styles.section}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta
          provident officiis nam, tempora fugit iste odio delectus. Facere
          sequi, recusandae placeat laudantium ipsa labore eaque tempora
          obcaecati odit ut quidem eveniet quaerat illo, quo iure error velit.
          Odio est incidunt dolores beatae quas! Nulla accusamus illum molestiae
          velit fugit temporibus commodi nihil??
        </section>
        <section className={styles.section}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta
          provident officiis nam, tempora fugit iste odio delectus. Facere
          sequi, recusandae placeat laudantium ipsa labore eaque tempora
          obcaecati odit ut quidem eveniet quaerat illo, quo iure error velit.
          Odio est incidunt dolores beatae quas! Nulla accusamus illum molestiae
          velit fugit temporibus commodi nihil??
        </section>
        <section className={styles.section}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta
          provident officiis nam, tempora fugit iste odio delectus. Facere
          sequi, recusandae placeat laudantium ipsa labore eaque tempora
          obcaecati odit ut quidem eveniet quaerat illo, quo iure error velit.
          Odio est incidunt dolores beatae quas! Nulla accusamus illum molestiae
          velit fugit temporibus commodi nihil??
        </section>
      </main>
    </>
  );
}
