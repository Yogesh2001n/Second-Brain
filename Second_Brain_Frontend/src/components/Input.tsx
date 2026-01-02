export function Input({
  ref,
  placeholder,
  type = "text",
}: {
  ref: any;
  placeholder: string;
  type?: "password" | "text";
}) {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        className="p-2 border placeholder-text-black rounded-sm w-full h-12"
        ref={ref}
      />
    </div>
  );
}
