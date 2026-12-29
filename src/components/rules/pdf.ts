/** The PDF reader library, loaded only on the manual page. */
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PDFDocumentProxy } from 'pdfjs-dist';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export type { PDFDocumentProxy };

export async function openPdf(file: Blob): Promise<PDFDocumentProxy> {
  return pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
}

export interface TextBit { text: string; /** left, top, width, height as shares of the page */ box: [number, number, number, number] }
export interface PageText { page: number; bits: TextBit[]; plain: string }

/** The words on one page and where each run of them sits. */
export async function readPage(doc: PDFDocumentProxy, page: number): Promise<PageText> {
  const p = await doc.getPage(page);
  const view = p.getViewport({ scale: 1 });
  const content = await p.getTextContent();
  const bits: TextBit[] = [];
  for (const item of content.items) {
    if (!('str' in item) || !item.str) continue;
    const [, , , , x, y] = pdfjs.Util.transform(view.transform, item.transform);
    const h = item.height || Math.abs(item.transform[3]);
    bits.push({ text: item.str, box: [x / view.width, (y - h) / view.height, item.width / view.width, (h * 1.2) / view.height] });
  }
  return { page, bits, plain: bits.map(b => b.text).join(' ').replace(/\s+/g, ' ') };
}

export { pdfjs };
