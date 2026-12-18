import { dodoDataUrl } from "./dodo-svg";

const INK = "#2B2D42";
const SAGE = "#A3B18A";
const TERRA = "#E07A5F";
const CREAM = "#F8F5F0";
const DISPLAY = '"Fraunces", "Baloo Bhaijaan 2", Georgia, serif';
const BODY = '"Nunito", "Baloo Bhaijaan 2", system-ui, sans-serif';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image failed to load"));
    img.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export interface CertificateText {
  title: string;
  quote: string;
  line: string;
  date: string;
  rtl: boolean;
}

/** Draws the Survival Certificate as a 1080×1350 PNG. */
export async function renderCertificate(text: CertificateText): Promise<Blob> {
  await Promise.all([
    document.fonts.load(`700 60px "Fraunces"`, text.quote),
    document.fonts.load(`700 60px "Baloo Bhaijaan 2"`, text.title),
    document.fonts.load(`700 30px "Nunito"`),
  ]).catch(() => undefined);

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unavailable");

  ctx.fillStyle = SAGE;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = CREAM;
  ctx.beginPath();
  ctx.roundRect(44, 44, W - 88, H - 88, 56);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.setLineDash([4, 16]);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.roundRect(76, 76, W - 152, H - 152, 36);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = "center";
  ctx.fillStyle = TERRA;
  ctx.font = `800 30px ${BODY}`;
  ctx.direction = "ltr";
  ctx.fillText("H A T E T H E L A N G U A G E", W / 2, 170);

  ctx.fillStyle = INK;
  ctx.direction = text.rtl ? "rtl" : "ltr";
  ctx.font = `700 74px ${DISPLAY}`;
  ctx.fillText(text.title, W / 2, 270);

  const dodo = await loadImage(dodoDataUrl("asleep"));
  ctx.drawImage(dodo, W / 2 - 190, 310, 380, 380);

  ctx.direction = "ltr";
  ctx.fillStyle = TERRA;
  ctx.font = `700 150px ${DISPLAY}`;
  ctx.fillText("“", W / 2, 840);
  ctx.fillStyle = INK;
  let size = 56;
  let lines: string[] = [];
  do {
    ctx.font = `italic 500 ${size}px ${DISPLAY}`;
    lines = wrap(ctx, text.quote, 820);
    size -= 4;
  } while (lines.length > 4 && size > 30);
  const lh = (size + 4) * 1.3;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 890 + i * lh));

  ctx.direction = text.rtl ? "rtl" : "ltr";
  ctx.font = `700 34px ${BODY}`;
  ctx.fillText(text.line, W / 2, 1178);
  ctx.globalAlpha = 0.65;
  ctx.font = `600 28px ${BODY}`;
  ctx.fillText(text.date, W / 2, 1226);
  ctx.direction = "ltr";
  ctx.globalAlpha = 1;

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("image export failed"))), "image/png"),
  );
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function canShareFile(blob: Blob, filename: string): boolean {
  const file = new File([blob], filename, { type: blob.type });
  return typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
}

export async function shareBlob(blob: Blob, filename: string, title: string) {
  const file = new File([blob], filename, { type: blob.type });
  try {
    await navigator.share({ files: [file], title });
  } catch (e) {
    if ((e as DOMException).name !== "AbortError") downloadBlob(blob, filename);
  }
}
