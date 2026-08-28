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
  shadows: [" "],
  shape: {
    borderRadius: "",
  },
  components: {
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
    },
    MuiMenu: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        paper: {
          borderRadius: 8,
          padding: 4,
        },
      },
    },
    MuiList: {
      styleOverrides: {
        root: {
          gap: 4,
          padding: 0,
          display: "flex",
          flexDirection: "column",
        },
      },
    },
    MuiFormHelperText: {
      defaultProps: { className: "caption", component: "div" },
      styleOverrides: {
        root: {
          marginTop: 8,
          "&.Mui-error": {
            color: "var(--palette-error-main)",
          },
        },
      },
    },
    MuiSkeleton: {
      defaultProps: {
        animation: "wave",
      },
      styleOverrides: {
        root: {
          borderRadius: 16,
          transform: "none",
        },
      },
    },

    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        popper: { color: "var(--palette-common-white) !important" },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          lineHeight: 1.57,
          fontSize: "0.875rem",
          color: "var(--palette-text-disabled)",
          "&.MuiInputLabel-shrink": {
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
            borderColor: "var(--palette-background-neutral)",
            transition: "border-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
          },
          "&.Mui-error fieldset": {
            borderColor: "var(--palette-error-main)",
          },
          "&.Mui-focused:not(.Mui-error) fieldset": {
            borderColor: "var(--palette-text-primary)",
          },
          ":hover:not(.Mui-error, .Mui-disabled) fieldset": {
            borderColor: "var(--palette-text-primary)",
          },
        },
      },
    },
    MuiTab: {
      defaultProps: { disableTouchRipple: true },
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
            fill: "currentcolor",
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
              fill="currentcolor"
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
    MuiPagination: {
      styleOverrides: {
        root: {
          "& .MuiPaginationItem-root": {
            ":hover": {
              backgroundColor:
                "rgba(var(--palette-secondary-darkChannel) / 0.48)",
              color: "var(--palette-secondary-contrastText)",
            },
          },
          "& .Mui-selected": {
            backgroundColor: "var(--palette-secondary-dark) !important",
            color: "var(--palette-secondary-contrastText)",
          },
          "& .Mui-disabled": {
            color: "var(--palette-action-disabled)",
          },
        },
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

    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: 14,
          fontWeight: 700,
          lineHeight: 1.71,
          padding: "6px 12px",
          "&.Mui-disabled": {
            boxShadow: "none !important",
            color: "var(--palette-action-disabled) !important",
            backgroundColor:
              "var(--palette-action-disabledBackground) !important",
          },
          "&.MuiButton-loading": {
            color: "transparent !important",
          },
          "& .MuiButton-loadingIndicator": {
            color: "var(--palette-action-disabled)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "var(--palette-action-active)",
          ":hover": {
            backgroundColor: "rgba(var(--palette-action-activeChannel) / .08)",
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontWeight: 400,
          borderRadius: 6,
          padding: "6px 8px",
          transition: "none",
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
          paper: { elevation: 0 },
        },
      },
      styleOverrides: {
        root: {
          zIndex: 100,
        },
      },
    },
    MuiPopover: {
      defaultProps: {
        elevation: 0,
        disableScrollLock: true,
        slotProps: {
          backdrop: { style: { backgroundColor: "#0000" } },
        },
      },
      styleOverrides: {
        root: {
          zIndex: 100,
        },
        paper: {
          backgroundImage:
            'url("/images/cyan-blur.png"), url("/images/red-blur.png")',
          backgroundPosition: "right top, left bottom",
          boxShadow: "var(--customShadows-dropdown)",
          backgroundRepeat: "no-repeat, no-repeat",
          backgroundSize: "50%, 50%",
        },
      },
    },
    MuiPopper: {
      styleOverrides: {
        root: {
          zIndex: 100,
          "& .MuiPaper-root": {
            backgroundImage:
              'url("/images/cyan-blur.png"), url("/images/red-blur.png")',
            backgroundPosition: "right top, left bottom",
            boxShadow: "var(--customShadows-dropdown)",
            backgroundRepeat: "no-repeat, no-repeat",
            backgroundSize: "50%, 50%",
            borderRadius: 10,
            minWidth: 140,
            padding: 4,
            "& .MuiDataGrid-columnsManagementHeader": {
              padding: "20px 16px",
              "& input": {
                fontSize: 15,
                paddingTop: 16,
                paddingBottom: 16,
              },
              "& .MuiInputAdornment-root": {
                color: "var(--palette-text-secondary)",
              },
            },
            "& .MuiDataGrid-columnsManagement": {
              gap: 4,
              padding: "0px 12px 16px",
            },
            "& label": {
              display: "inline-flex",
              fontSize: "0.875rem",
              userSelect: "none",
              marginLeft: 0,
              gap: 4,
            },
            "& .MuiDataGrid-columnsManagementFooter": {
              borderTop: "1px dashed rgba(145, 158, 171, 0.2)",
              padding: 12,
              "& button:not(Mui-disabled)": {
                color: "var(--palette-background-default)",
                backgroundColor: "var(--palette-text-primary)",
                boxShadow: "rgba(var(--palette-shadow) / .16) 0px 8px 16px 0px",
              },
            },
          },
        },
      },
    },
  },
});
