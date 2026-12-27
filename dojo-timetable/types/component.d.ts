/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#hour": HTMLSelectElement;
  readonly "#session": HTMLInputElement;
  readonly "#reserve": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#schedule": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
