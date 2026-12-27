import { Fragment } from "react";
import { Link } from "react-router-dom";
import { type Block, type ListItem, headingId } from "@/content/blog";

const linkClass =
  "font-medium text-foreground underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-deep";

/** Turns [label](href) into links. Paths starting with "/" stay inside the app. */
const RichText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!match) return <Fragment key={index}>{part}</Fragment>;
      const [, label, href] = match;
      return href.startsWith("/") ? (
        <Link key={index} to={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    })}
  </>
);

const Item = ({ item }: { item: ListItem }) => (
  <>
    {item.lead && <strong className="font-semibold text-foreground">{item.lead} </strong>}
    <RichText text={item.text} />
  </>
);

const renderBlock = (block: Block, index: number) => {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={index}
          id={headingId(block.text)}
          className="scroll-mt-28 pt-8 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground md:text-[2.125rem]"
        >
          {block.text}
        </h2>
      );
    case "list":
      return block.ordered ? (
        <ol key={index} className="list-decimal space-y-3 pl-7 marker:font-semibold marker:text-ember-deep">
          {block.items.map((item) => (
            <li key={item.text} className="pl-2">
              <Item item={item} />
            </li>
          ))}
        </ol>
      ) : (
        <ul key={index} className="list-disc space-y-4 pl-6 marker:text-ember">
          {block.items.map((item) => (
            <li key={item.text} className="pl-2">
              <Item item={item} />
            </li>
          ))}
        </ul>
      );
    case "table": {
      const numeric = block.head.length > 2;
      return (
        <div key={index} className="rounded-lg bg-mist p-5 sm:p-8">
          <table className="w-full border-collapse text-left text-[16px] leading-snug sm:text-[17px]">
            <caption className="pb-5 text-left text-[15px] text-muted-foreground">{block.caption}</caption>
            <thead>
              <tr className="border-b-2 border-foreground">
                {block.head.map((cell, column) =>
                  cell ? (
                    <th
                      key={column}
                      scope="col"
                      className={`pb-3 align-bottom font-semibold ${column ? "pl-4" : ""} ${numeric && column ? "text-right" : ""}`}
                    >
                      {cell}
                    </th>
                  ) : (
                    <td key={column} />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => {
                const strong = block.strongRows?.includes(rowIndex);
                return (
                  <tr key={row[0]} className={`border-b border-[#D3C4CF] last:border-0 ${strong ? "font-semibold" : ""}`}>
                    <th scope="row" className={`py-3.5 align-top ${strong || !numeric ? "font-semibold" : "font-normal"}`}>
                      {row[0]}
                    </th>
                    {row.slice(1).map((cell, column) => (
                      <td key={column} className={`py-3.5 pl-4 align-top ${numeric ? "text-right" : ""}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }
    case "pull":
      return (
        <p
          key={index}
          className="py-6 text-[1.625rem] font-semibold leading-[1.22] tracking-[-0.025em] text-plum md:text-[2rem]"
        >
          {block.text}
        </p>
      );
    default:
      return (
        <p key={index}>
          <RichText text={block.text} />
        </p>
      );
  }
};

/** 40rem at 19px gives roughly 70 characters per line. */
const ArticleBody = ({ body }: { body: Block[] }) => (
  <div className="max-w-[40rem] space-y-6 text-[18px] leading-[1.7] text-foreground md:text-[19px]">
    {body.map(renderBlock)}
  </div>
);

export default ArticleBody;
