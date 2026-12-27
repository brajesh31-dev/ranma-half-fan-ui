/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#cloth": HTMLInputElement;
  readonly "#edge": HTMLInputElement;
  readonly "#swap": HTMLButtonElement;
  readonly "#export": HTMLButtonElement;
  readonly "#garment": SVGSVGElement;
  readonly "#shirt": SVGPathElement;
  readonly "#trim": SVGPathElement;
  readonly "#colors": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
