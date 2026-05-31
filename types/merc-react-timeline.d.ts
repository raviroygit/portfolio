// @merc/react-timeline ships no type declarations; declare a minimal surface
// for the components this project uses.
declare module "@merc/react-timeline" {
  import type { ComponentType, ReactNode } from "react";

  export const Timeline: ComponentType<{ children?: ReactNode }>;
  export const Events: ComponentType<{ children?: ReactNode }>;

  export const ImageEvent: ComponentType<{
    date: string;
    text?: string;
    src: string;
    alt?: string;
    className?: string;
    children?: ReactNode;
  }>;

  export const UrlButton: ComponentType<{
    href: string;
    target?: string;
    children?: ReactNode;
  }>;

  export const TextEvent: ComponentType<Record<string, unknown>>;
  export const YouTubeEvent: ComponentType<Record<string, unknown>>;
}
