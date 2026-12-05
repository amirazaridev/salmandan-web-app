import type { Ref } from "react";

export default function ArticleBody({
  paragraphs,
  ref,
}: {
  paragraphs: string[];
  ref?: Ref<HTMLElement>;
}) {
  return (
    <>
      <div className="via-primary-200/70 my-5 h-px bg-linear-to-l from-transparent to-transparent" />

      <article ref={ref} className="flex flex-col gap-4">
        <h2 className="sr-only">متن مقاله</h2>
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-primary-900/85 text-[15px] leading-8 lg:text-base lg:leading-9"
          >
            {paragraph}
          </p>
        ))}
      </article>
    </>
  );
}
