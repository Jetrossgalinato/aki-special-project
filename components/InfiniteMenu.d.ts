import type { ComponentType } from "react";

export interface InfiniteMenuItem {
  image: string;
  link: string;
  title: string;
  subtitle?: string;
  description: string;
}

export interface InfiniteMenuProps {
  items?: InfiniteMenuItem[];
  count?: number;
  tileSize?: number;
  roundness?: number;
  zoom?: number;
  pullBack?: number;
  stretch?: number;
  inertia?: number;
  autoplay?: number;
  grayscale?: boolean;
  dim?: number;
  intro?: boolean;
  showInfo?: boolean;
  theme?: "dark" | "light";
  accentColor?: string;
}

declare const InfiniteMenu: ComponentType<InfiniteMenuProps>;
export default InfiniteMenu;
