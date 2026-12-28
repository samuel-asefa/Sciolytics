/** Pictures used in guides and on flashcards. Every file is public domain or Creative Commons; keep the credit with it. */
export interface GuidePicture {
  src: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  license: string;
  licenseUrl?: string;
  /** The file's own page, where the licence was read */
  source: string;
}

export const PICTURES: Record<string, GuidePicture> = {};
