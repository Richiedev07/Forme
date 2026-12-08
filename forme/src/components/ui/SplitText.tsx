import { Fragment, type CSSProperties, type ElementType } from "react";

/**
 * Headline whose words rise out of a mask as it scrolls into view.
 * Server-rendered, so the text is always present for search engines and screen readers.
 * The animation itself is driven by CSS plus <SiteEffects />.
 */
export function SplitText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <Tag className={className} data-reveal="words" style={{ "--d": `${delay}ms` } as CSSProperties}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ "--i": i } as CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
