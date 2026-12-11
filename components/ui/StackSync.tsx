"use client";

import { useEffect, useRef } from "react";

/**
 * Lets the pinned heading in <Process> leave the screen at the same moment the card stack does.
 *
 * The heading can only stay pinned until the bottom of its parent box. The cards start sliding away
 * once the list's bottom edge reaches the last card, which is (the last card's height + 50px) before
 * the list ends. So we measure that and publish it as --stack-off on the <section>; Process uses it to
 * end the heading's box exactly there (and adds the same amount back as padding, so nothing else moves).
 *
 * The 50px = (where the last card sticks) − (where the bottom of the pinned heading sits).
 * If you change the sticky `top-[…]` values or the header height in Process, update this number.
 */
const SPACE_BETWEEN_HEADER_AND_LAST_CARD = 50;

export function StackSync() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = marker.current?.closest("section");
    const lastCard = section?.querySelector<HTMLElement>("ol > li:last-child");
    if (!section || !lastCard) return;

    const update = () => {
      const h = Math.round(lastCard.getBoundingClientRect().height);
      section.style.setProperty("--stack-off", `${h + SPACE_BETWEEN_HEADER_AND_LAST_CARD}px`);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(lastCard);
    return () => {
      ro.disconnect();
      section.style.removeProperty("--stack-off");
    };
  }, []);

  return <span ref={marker} hidden />;
}