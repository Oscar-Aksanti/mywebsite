import { type ReactNode } from "react";
import clsx from "clsx";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("mx-auto max-w-editorial px-6 md:px-12 lg:px-16", className)}>
      {children}
    </div>
  );
}
