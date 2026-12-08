const MAP: Record<string, string> = {
  "0": "abcdef",
  "1": "bc",
  "2": "abged",
  "3": "abcdg",
  "4": "bcfg",
  "5": "acdfg",
  "6": "acdefg",
  "7": "abc",
  "8": "abcdefg",
  "9": "abcdfg",
};

const BARS = ["a", "b", "c", "d", "e", "f", "g"] as const;

export function SegmentDigit({
  value,
  lit = true,
}: {
  value: string;
  lit?: boolean;
}) {
  const on = MAP[value] ?? "";
  return (
    <span className="seg" aria-hidden="true">
      {BARS.map((bar) => {
        const inDigit = on.includes(bar);
        let state = "";
        if (lit && inDigit) state = " is-on";
        else if (!lit && inDigit) state = " is-dim";
        return <span key={bar} className={`seg-bar seg-${bar}${state}`} />;
      })}
    </span>
  );
}

export function SegmentPair({
  value,
  lit = true,
  size = "row",
}: {
  value: string;
  lit?: boolean;
  size?: "hero" | "row";
}) {
  const digits = value.padStart(2, "0").slice(-2).split("");
  return (
    <span className={`seg-pair seg-pair-${size}`} aria-hidden="true">
      {digits.map((digit, index) => (
        <SegmentDigit key={`${digit}-${index}`} value={digit} lit={lit} />
      ))}
    </span>
  );
}

export function MeterWord({ children }: { children: string }) {
  const ghost = "~".repeat(Math.max(children.length, 1));
  return (
    <span className="meter-word">
      <span className="meter-word-ghost" aria-hidden="true">
        {ghost}
      </span>
      <span className="meter-word-live">{children}</span>
    </span>
  );
}
