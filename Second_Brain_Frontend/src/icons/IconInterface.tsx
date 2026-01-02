export interface Icons {
  size: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
  onclick?: () => void;
}

export const sizeStyles = {
  sm: "size-2",
  md: "size-4",
  lg: "size-6",
  xl: "size-8",
  "2xl": "size-10",
  "3xl": "size-14",
  "4xl": "size-18",
};
