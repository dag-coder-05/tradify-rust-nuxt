"use client";

import { createTheme } from "@mui/material/styles";

export default createTheme({
  cssVariables: {
    cssVarPrefix: "",
    colorSchemeSelector: "data",
    disableCssColorScheme: true,
  },
  colorSchemes: {
    light: {
      palette: {
        common: {
          black: false,
          white: false,
          background: " ",
          onBackground: " ",
          backgroundChannel: " ",
          onBackgroundChannel: "",
        },
        primary: "",
        secondary: "",
        info: "",
        success: "",
        warning: "",
        error: "",
        text: "",
        background: {
          paper: "",
          default: "",
          paperChannel: "",
          defaultChannel: "",
        },
        grey: false,
        Alert: {
          warningColor: true,
          warningFilledBg: true,
          warningFilledColor: true,
          warningIconColor: true,
          warningStandardBg: true,
          errorColor: true,
          errorFilledBg: true,
          errorFilledColor: true,
          errorIconColor: true,
          errorStandardBg: true,
          infoColor: true,
          infoFilledBg: true,
          infoFilledColor: true,
          infoIconColor: true,
          infoStandardBg: true,
          successColor: true,
          successFilledBg: true,
          successFilledColor: true,
          successIconColor: true,
          successStandardBg: true,
        },
        Chip: {
          defaultAvatarColor: " ",
          defaultIconColor: " ",
          defaultBorder: " ",
        },
        Button: { inheritContainedBg: " ", inheritContainedHoverBg: " " },
        AppBar: { darkBg: true, defaultBg: true, darkColor: true },
        FilledInput: { disabledBg: " ", bg: " ", hoverBg: " " },
        Switch: { defaultColor: " ", defaultDisabledColor: " " },
        SpeedDialAction: { fabHoverBg: " " },
        StepConnector: { border: " " },
        StepContent: { border: " " },
        Avatar: { defaultBg: true },
        Skeleton: { bg: " " },
        dividerChannel: " ",
        divider: " ",
        action: "",
      },
      opacity: {
        switchTrack: "",
        inputUnderline: "",
        inputPlaceholder: "",
        switchTrackDisabled: "",
      },
      overlays: [],
    },
    dark: {
      palette: {
        common: {
          black: false,
          white: false,
          background: " ",
          onBackground: " ",
          backgroundChannel: " ",
          onBackgroundChannel: " ",
        },
        primary: "",
        secondary: "",
        info: "",
        success: "",
        warning: "",
        error: "",
        text: "",
        background: {
          paper: "",
          default: "",
          paperChannel: "",
          defaultChannel: "",
        },
        grey: " ",
        Alert: {
          warningColor: true,
          warningFilledBg: true,
          warningFilledColor: true,
          warningIconColor: true,
          warningStandardBg: true,
          errorColor: true,
          errorFilledBg: true,
          errorFilledColor: true,
          errorIconColor: true,
          errorStandardBg: true,
          infoColor: true,
          infoFilledBg: true,
          infoFilledColor: true,
          infoIconColor: true,
          infoStandardBg: true,
          successColor: true,
          successFilledBg: true,
          successFilledColor: true,
          successIconColor: true,
          successStandardBg: true,
        },
        Chip: {
          defaultAvatarColor: " ",
          defaultIconColor: " ",
          defaultBorder: " ",
        },
        Button: { inheritContainedBg: " ", inheritContainedHoverBg: " " },
        AppBar: { darkBg: true, defaultBg: true, darkColor: true },
        FilledInput: { disabledBg: " ", bg: " ", hoverBg: " " },
        Switch: { defaultColor: " ", defaultDisabledColor: " " },
        SpeedDialAction: { fabHoverBg: " " },
        StepConnector: { border: " " },
        StepContent: { border: " " },
        Avatar: { defaultBg: true },
        dividerChannel: " ",
        Skeleton: { bg: " " },
        Tooltip: { bg: " " },
        divider: " ",
        action: "",
      },
      opacity: {
        switchTrack: "",
        inputUnderline: "",
        inputPlaceholder: "",
        switchTrackDisabled: "",
      },
      overlays: [],
    },
  },
  typography: {
    fontFamily: "Inter",
    h1: undefined,
    h2: undefined,
    h3: undefined,
    h4: undefined,
    h5: undefined,
    h6: undefined,
    subtitle1: undefined,
    subtitle2: undefined,
    body1: undefined,
    body2: undefined,
    caption: undefined,
    overline: undefined,
    button: undefined,
  },

  zIndex: "",
  spacing: "",
  shadows: [""],
  shape: {
    borderRadius: "",
  },
  components: {
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: "unset",
        },
      },
    },
    MuiSkeleton: {
      defaultProps: {
        animation: "wave",
      },
      styleOverrides: {
        root: {
          transform: "none",
          borderRadius: 16,
        },
      },
    },
    MuiFormHelperText: {
      defaultProps: { className: "caption", component: "div" },
      styleOverrides: {
        root: {
          marginTop: 8,
          marginLeft: 12,
          "&.Mui-error": {
            color: "var(--palette-error-main)",
          },
        },
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        popper: { color: "var(--palette-common-white)" },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "var(--palette-text-disabled)",
          fontSize: "0.875rem",
          lineHeight: 1.57,
          "&.MuiInputLabel-shrink": {
            color: "var(--palette-text-secondary)",
            fontSize: "1rem",
            fontWeight: 600,
          },
          "&.Mui-focused:not(.Mui-error)": {
            color: "var(--palette-text-primary)",
          },
          "&.Mui-error": {
            color: "var(--palette-error-main)",
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          "& input": {
            boxSizing: "content-box !important",
          },
          "& fieldset": {
            borderColor: "rgba(145 158 171 / 0.2)",
            transition: "border-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
          },
          "&.Mui-error > fieldset": {
            borderColor: "var(--palette-error-main)",
          },
          "&.Mui-focused:not(.Mui-error) > fieldset": {
            borderColor: "var(--palette-text-primary)",
          },
          ":hover:not(.Mui-error, .Mui-disabled) > fieldset": {
            borderColor: "var(--palette-text-primary)",
          },
        },
      },
    },
    MuiTab: {
      defaultProps: { disableTouchRipple: true, iconPosition: "start" },
      styleOverrides: {
        root: {
          "&.Mui-selected": { fontWeight: 600 },
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(var(--palette-grey-800Channel) / 0.48)",
        },
      },
    },
    MuiCheckbox: {
      defaultProps: {
        size: "small",
        icon: (
          <svg
            className="checkbox"
            focusable="false"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="M17.9 2.318A5 5 0 0 1 22.895 7.1l.005.217v10a5 5 0 0 1-4.783 4.995l-.217.005h-10a5 5 0 0 1-4.995-4.783l-.005-.217v-10a5 5 0 0 1 4.783-4.996l.217-.004h10Zm-.5 1.5h-9a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4Z"></path>
          </svg>
        ),
        checkedIcon: (
          <svg
            className="checkbox"
            focusable="false"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="M17 2a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm-1.625 7.255-4.13 4.13-1.75-1.75a.881.881 0 0 0-1.24 0c-.34.34-.34.89 0 1.24l2.38 2.37c.17.17.39.25.61.25.23 0 .45-.08.62-.25l4.75-4.75c.34-.34.34-.89 0-1.24a.881.881 0 0 0-1.24 0Z"></path>
          </svg>
        ),
        indeterminateIcon: (
          <svg
            className="checkbox"
            focusable="false"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="M17,2 C19.7614,2 22,4.23858 22,7 L22,7 L22,17 C22,19.7614 19.7614,22 17,22 L17,22 L7,22 C4.23858,22 2,19.7614 2,17 L2,17 L2,7 C2,4.23858 4.23858,2 7,2 L7,2 Z M15,11 L9,11 C8.44772,11 8,11.4477 8,12 C8,12.5523 8.44772,13 9,13 L15,13 C15.5523,13 16,12.5523 16,12 C16,11.4477 15.5523,11 15,11 Z"></path>
          </svg>
        ),
      },
      styleOverrides: {
        root: {
          padding: 8,
          color: "var(--palette-text-secondary)",
          "& .checkbox": {
            width: "1em",
            height: "1em",
            flexShrink: 0,
            userSelect: "none",
            fontSize: "1.25rem",
            fill: "currentColor",
            display: "inline-block",
            transition: "fill 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          },
          "&.Mui-checked": {
            color: "var(--palette-primary-main)",
          },
        },
      },
    },
    MuiRating: {
      defaultProps: {
        icon: (
          <svg width={20} height={20} viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M17.56,21 C17.4000767,21.0006435 17.2423316,20.9629218 17.1,20.89 L12,18.22 L6.9,20.89 C6.56213339,21.067663 6.15259539,21.0374771 5.8444287,20.8121966 C5.53626201,20.5869161 5.38323252,20.2058459 5.45,19.83 L6.45,14.2 L2.33,10.2 C2.06805623,9.93860108 1.9718844,9.55391377 2.08,9.2 C2.19824414,8.83742187 2.51242293,8.57366684 2.89,8.52 L8.59,7.69 L11.1,2.56 C11.2670864,2.21500967 11.6166774,1.99588989 12,1.99588989 C12.3833226,1.99588989 12.7329136,2.21500967 12.9,2.56 L15.44,7.68 L21.14,8.51 C21.5175771,8.56366684 21.8317559,8.82742187 21.95,9.19 C22.0581156,9.54391377 21.9619438,9.92860108 21.7,10.19 L17.58,14.19 L18.58,19.82 C18.652893,20.2027971 18.4967826,20.5930731 18.18,20.82 C17.9989179,20.9468967 17.7808835,21.010197 17.56,21 L17.56,21 Z"
            />
          </svg>
        ),
        emptyIcon: (
          <svg width={20} height={20} viewBox="0 0 24 24">
            <path
              fill="var(--palette-text-disabled)"
              d="M17.56,21 C17.4000767,21.0006435 17.2423316,20.9629218 17.1,20.89 L12,18.22 L6.9,20.89 C6.56213339,21.067663 6.15259539,21.0374771 5.8444287,20.8121966 C5.53626201,20.5869161 5.38323252,20.2058459 5.45,19.83 L6.45,14.2 L2.33,10.2 C2.06805623,9.93860108 1.9718844,9.55391377 2.08,9.2 C2.19824414,8.83742187 2.51242293,8.57366684 2.89,8.52 L8.59,7.69 L11.1,2.56 C11.2670864,2.21500967 11.6166774,1.99588989 12,1.99588989 C12.3833226,1.99588989 12.7329136,2.21500967 12.9,2.56 L15.44,7.68 L21.14,8.51 C21.5175771,8.56366684 21.8317559,8.82742187 21.95,9.19 C22.0581156,9.54391377 21.9619438,9.92860108 21.7,10.19 L17.58,14.19 L18.58,19.82 C18.652893,20.2027971 18.4967826,20.5930731 18.18,20.82 C17.9989179,20.9468967 17.7808835,21.010197 17.56,21 L17.56,21 Z"
            />
          </svg>
        ),
      },
    },
    MuiRadio: {
      defaultProps: {
        size: "small",
      },
      styleOverrides: {
        root: {
          color: "var(--palette-text-disabled)",
          "&.Mui-checked": {
            color: "var(--palette-primary-main)",
          },
        },
      },
    },
    MuiAutocomplete: {
      defaultProps: {
        freeSolo: true,
        multiple: true,
        fullWidth: true,
        noOptionsText: "Нет данных",
        forcePopupIcon: false,
        disableClearable: true,
        disableCloseOnSelect: true,
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "var(--palette-action-active)",
          ":hover": {
            backgroundColor: "rgba(var(--palette-action-activeChannel) / 0.08)",
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          padding: "6px 8px",
          borderRadius: 6,
          "&.Mui-selected": {
            fontWeight: 600,
            backgroundColor: "var(--palette-action-selected)",
          },
          ":hover": { backgroundColor: "var(--palette-action-hover)" },
        },
      },
    },
    MuiDrawer: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          zIndex: 100,
        },
      },
    },
    MuiDialog: {
      defaultProps: {
        slotProps: {
          paper: { elevation: 0, className: "dropdown-paper" },
        },
      },
      styleOverrides: {
        root: {
          zIndex: 100,
        },
        paper: {
          padding: 24,
          borderRadius: 16,
        },
      },
    },
    MuiPopover: {
      defaultProps: {
        elevation: 0,
        slotProps: {
          backdrop: { style: { backgroundColor: "transparent" } },
        },
      },
      styleOverrides: {
        root: {
          zIndex: 100,
        },
      },
    },
    MuiPopper: {
      styleOverrides: {
        root: {
          zIndex: 100,
        },
      },
    },
    MuiSpeedDial: {
      defaultProps: {
        ariaLabel: "",
      },
    },
    MuiPagination: {
      defaultProps: {
        shape: "rounded",
      },
    },
    MuiSelect: {
      defaultProps: {
        IconComponent: () => (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path
              fill="var(--palette-text-secondary)"
              d="M12 16a1 1 0 0 1-.64-.23l-6-5a1 1 0 1 1 1.28-1.54L12 13.71l5.36-4.32a1 1 0 0 1 1.41.15a1 1 0 0 1-.14 1.46l-6 4.83A1 1 0 0 1 12 16"
            ></path>
          </svg>
        ),
      },
    },
    MuiCircularProgress: {
      defaultProps: {
        style: {
          color: "var(--palette-action-disabled)",
          width: 16,
          height: 16,
          position: "absolute",
        },
      },
    },
  },
});
