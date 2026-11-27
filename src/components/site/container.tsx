import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Page-width wrapper: 1440 max, 20 px margins on mobile, 80 px from 1024 up. */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-page px-page-x-mobile lg:px-page-x",
        className,
      )}
      {...props}
    />
  );
}
