/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#join": HTMLButtonElement;
  readonly "#call": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#line": HTMLOListElement;
  readonly "#next": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
