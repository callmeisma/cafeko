import { Fragment } from "react";

/** Renders heading lines separated by <br />, with one line in the accent color. */
export default function AccentLines({
  lines,
  accent,
  accentClass,
}: {
  lines: string[];
  accent: number;
  accentClass: string;
}) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {i === accent ? <span className={accentClass}>{line}</span> : line}
        </Fragment>
      ))}
    </>
  );
}
