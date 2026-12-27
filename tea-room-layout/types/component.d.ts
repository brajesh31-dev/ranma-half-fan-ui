/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#token": HTMLSelectElement;
  readonly "#tray": HTMLDivElement;
  readonly "#rotate": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#contents": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
