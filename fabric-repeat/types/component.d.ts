/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#shape": HTMLSelectElement;
  readonly "#count": HTMLInputElement;
  readonly "#angle": HTMLInputElement;
  readonly "#save": HTMLButtonElement;
  readonly "#fabric": SVGSVGElement;
  readonly "#motifs": SVGGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
