/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#form": HTMLSelectElement;
  readonly "#accessory": HTMLSelectElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#hair": SVGPathElement;
  readonly "#ribbon": SVGRectElement;
  readonly "#caption": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
