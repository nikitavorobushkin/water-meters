import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      grey10: string;
      grey20: string;
      grey25: string;
      grey30: string;
      grey35: string;
      grey40: string;
      grey45: string;
      grey50: string;
      grey60: string;
      grey70: string;
      grey80: string;

      red10: string;
      red20: string;
      red30: string;

      white: string;
    };
    fontSize: {
      sm: string;
      md: string;
      lg: string;
    };
    size: {
      sm: string;
      md: string;
      lg: string;
    };
    spacing: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
    };
    borderRadius: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
    };
    containerWidth: string;
    containerPaddingX: string;
  }
}
