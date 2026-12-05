import { IconGenerator, type IconProps } from "../../core";

// Source: the portfolio footer's existing npm wordmark.
const NpmWordmarkIcon = IconGenerator({
  tag: "svg",
  attr: { fill: "currentColor", viewBox: "0 0 15 15" },
  child: [{
    tag: "path",
    attr: {
      fillRule: "evenodd",
      d: "M0 4H15V11H7V13H4V11H0V4ZM4 10V5H1V10H2V6H3V10H4ZM5 5V12H6V10H8V5H5ZM9 5V10H10V6H11V10H12V6H13V10H14V5H9ZM6 9V6H7V9H6Z",
    },
    child: [],
  }],
}, "filled", "npm-wordmark");

export function NpmWordmark(props: IconProps) {
  return <NpmWordmarkIcon {...props} />;
}
