/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#text": HTMLInputElement;
  readonly "#category": HTMLSelectElement;
  readonly "#post": HTMLButtonElement;
  readonly "#filter": HTMLSelectElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#notices": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
