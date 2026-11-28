import { ReactNode } from "react";

type Props = { title: string; description: string; children?: ReactNode };

export default function AuthHeader({
  description,
  title,
  children,
}: Props): ReactNode {
  return (
    <div className="text-center">
      <h2 className="text-primary-800 text-xl leading-tight font-bold sm:text-3xl md:text-2xl">
        {title}
      </h2>
      <p className="text-foreground-strong/75 mt-3 text-xs leading-relaxed font-medium">
        {description}
      </p>
      {children}
    </div>
  );
}
