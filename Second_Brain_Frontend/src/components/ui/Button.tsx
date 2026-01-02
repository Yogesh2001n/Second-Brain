interface ButtonProps {
  variant: "primary" | "secondary";
  size: "sm" | "md" | "lg";
  text: string;
  startIcon?: any;
  onClick?: () => void;
  loading?: boolean;
}

const StyleVariant = {
  primary: "bg-purple-600 text-white",
  secondary: "bg-purple-200 text-purple-600",
};

const sizeStyles = {
  sm: "py-1 px-2",
  md: "py-2 px-4",
  lg: "py-4 px-6",
};

const defaultStyles =
  "rounded-md cursor-pointer flex gap-2 items-center justify-center duration-200 hover:scale-102  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100";

export function Button(props: ButtonProps) {
  return (
    <button
      disabled={props.loading}
      onClick={props.onClick}
      className={`${StyleVariant[props.variant]} ${defaultStyles} ${
        sizeStyles[props.size]
      } `}
    >
      {props.startIcon}
      {props.text}
    </button>
  );
}
