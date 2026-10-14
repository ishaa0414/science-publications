import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = ComponentPropsWithRef<"div"> & {
  as?: ElementType;
};

/**
 * The one place that sets the site's horizontal content width and gutters.
 * The values live in globals.css as --container-max and --gutter.
 * Backgrounds stay full width on the parent; only content goes in here.
 * Pass vertical spacing and layout classes only, never horizontal padding
 * or a max-width, so every section lines up on the same edges.
 */
export default function Container({
  as: Tag = "div",
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-(--container-max) px-(--gutter)", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
