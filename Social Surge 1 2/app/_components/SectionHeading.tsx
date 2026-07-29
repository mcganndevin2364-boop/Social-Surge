import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, children, center = false }: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl lg:text-5xl">{title}</h2>
      {children ? <p className="mt-4 text-lg leading-8 text-ink/68">{children}</p> : null}
    </div>
  );
}
