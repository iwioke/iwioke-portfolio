"use client";

import {liftValley} from "@/lib/valley-bus";

/** Round arrow under the hero; activating it lifts the flowers into the air. */
export function GoButton({label}: {label: string}) {
  return (
    <a className="go" href="#works" id="go" aria-label={label} onClick={liftValley}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6" /></svg>
    </a>
  );
}
