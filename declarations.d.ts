declare module "react" {
  export type ReactNode = any;
  export type ElementRef<T> = any;
  export type ComponentPropsWithoutRef<T> = any;
  export function forwardRef<T, P>(render: (props: P, ref: any) => any): any;
  export const useState: any;
  export const useEffect: any;
}

declare module "react/jsx-runtime" {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module "@radix-ui/react-icons" {
  export const ChevronDownIcon: any;
}

declare module "@radix-ui/react-navigation-menu" {
  export const Root: any;
  export const List: any;
  export const Item: any;
  export const Trigger: any;
  export const Content: any;
  export const Link: any;
  export const Viewport: any;
  export const Indicator: any;
}

declare module "class-variance-authority" {
  export function cva(...args: any[]): any;
  export type VariantProps<T> = any;
}

declare module "clsx" {
  export type ClassValue = any;
  export function clsx(...inputs: any[]): string;
}

declare module "tailwind-merge" {
  export function twMerge(...inputs: any[]): string;
}

declare module "lucide-react" {
  export type LucideIcon = any;
  export const CreditCardIcon: any;
  export const Loader: any;
  export const SquareCheckIcon: any;
  export const SquareChevronUpIcon: any;
  export const SquarePowerIcon: any;
  export const ToggleRight: any;
  export const ChevronDown: any;
}

declare module "next/link" {
  const Link: any;
  export default Link;
}
