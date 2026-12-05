export default function ArticleHeader({
  title,
  excerpt,
}: {
  title: string;
  excerpt: string;
}) {
  return (
    <>
      <h1 className="text-foreground-strong mt-2.5 text-xl leading-snug font-bold sm:text-2xl lg:text-[1.75rem]">
        {title}
      </h1>

      <p className="text-subtle-foreground mt-2 text-sm leading-7 lg:text-[15px] lg:leading-8">
        {excerpt}
      </p>
    </>
  );
}
