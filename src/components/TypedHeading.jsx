import { useEffect, useState } from "react";
import { useEntrance } from "./Motion";

export default function TypedHeading({ as: Heading = "h2", id, children, accent }) {
  const [heading, phase] = useEntrance();
  const text = accent ? `${children} ${accent}` : children;
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (phase !== "play") return;

    const interval = accent ? 56 : 38;
    let timer;
    let nextAt = performance.now();
    let index = 0;

    function typeNext() {
      // Pause between words, then show the space and the next letter together.
      index += text[index] === " " ? 2 : 1;
      if (index >= text.length) return setPosition(text.length);
      setPosition(index);

      // Correct timer drift without rushing through letters after a long pause.
      const now = performance.now();
      const delay = text[index] === " " ? interval * 2 : interval;
      nextAt = Math.max(nextAt, now - interval / 2) + delay;
      timer = setTimeout(typeNext, nextAt - now);
    }

    typeNext();
    return () => clearTimeout(timer);
  }, [phase, text, accent]);

  // Keep the remaining letters in the line so typing never moves the content below.
  function line(value, offset = 0) {
    const count = Math.max(0, position - offset);
    if (phase === "static" || position >= text.length || count > value.length) return value;
    return (
      <>
        {value.slice(0, count)}
        <span className={count ? "untyped caret" : "untyped"}>{value.slice(count)}</span>
      </>
    );
  }

  return (
    <Heading id={id} ref={heading} aria-label={text}>
      {line(children)}
      {accent && <> <span className="name-accent">{line(accent, children.length + 1)}</span></>}
    </Heading>
  );
}
