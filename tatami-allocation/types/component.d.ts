/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#tag": HTMLSelectElement;
  readonly "#room": HTMLSelectElement;
  readonly "#move": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#rooms": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
