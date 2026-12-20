import "react";

// Lets a `style` prop set CSS custom properties (`--cover-placeholder`), the
// one inline style the project allows, for values only known at build or run
// time. Without this, TypeScript rejects any property CSSProperties doesn't list.
declare module "react" {
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined;
  }
}
