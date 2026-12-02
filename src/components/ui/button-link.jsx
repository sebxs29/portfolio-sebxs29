import { cn } from "@/lib/utils";
import { buttonVariants } from "./button-variants";

function ButtonLink({
  className,
  variant = "default",
  size = "default",
  ...props
}) {
  return (
    <a
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { ButtonLink };
