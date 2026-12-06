// Builds the Expression of Interest as an A4 PDF in the browser. Each page is drawn
// on a canvas (so any language the visitor types prints correctly) and wrapped in a PDF.

export interface PdfSection {
  num: string;
  title: string;
  hint?: string;
  bullets?: string[];
  rows: [label: string, value: string][];
}

interface PdfInput {
  sections: PdfSection[];
  submittedTo: string[];
  note: string;
  logo?: HTMLImageElement | null;
}

const W = 595;
const H = 842;
const M = 44;
const SCALE = 2;
const FONT = "Inter, Arial, sans-serif";

function wrap(g: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/)) {
      let rest = word;
      if (line && g.measureText(`${line} ${rest}`).width > width) {
        lines.push(line);
        line = "";
      }
      // very long unbroken text is cut into pieces
      while (g.measureText(rest).width > width) {
        let n = rest.length - 1;
        while (n > 1 && g.measureText(rest.slice(0, n)).width > width) n--;
        lines.push(rest.slice(0, n));
        rest = rest.slice(n);
      }
      line = line ? `${line} ${rest}` : rest;
    }
    lines.push(line);
  }
  return lines;
}

function drawPages({ sections, submittedTo, note, logo }: PdfInput) {
  const pages: HTMLCanvasElement[] = [];
  let g!: CanvasRenderingContext2D;
  let y = 0;

  const font = (size: number, weight = 400) => (g.font = `${weight} ${size}px ${FONT}`);
  const text = (value: string, x: number, top: number, color: string) => {
    g.fillStyle = color;
    g.fillText(value, x, top);
  };
  const newPage = () => {
    const canvas = document.createElement("canvas");
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    g = canvas.getContext("2d")!;
    g.scale(SCALE, SCALE);
    g.textBaseline = "top";
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#4c1d95";
    g.fillRect(0, 0, W, 8);
    pages.push(canvas);
    y = 34;
  };
  const room = (height: number) => {
    if (y + height > H - 50) newPage();
  };
  const paragraph = (value: string, x: number, width: number, size: number, weight: number, color: string, gap = 4) => {
    font(size, weight);
    for (const line of wrap(g, value, width)) {
      room(size + gap);
      font(size, weight);
      text(line, x, y, color);
      y += size + gap;
    }
  };

  newPage();
  const left = logo?.complete && logo.naturalWidth ? M + 74 : M;
  if (left > M) g.drawImage(logo!, M, y, 60, 60);
  font(9, 700);
  text("WESTERN AUSTRALIAN (WA) CURRICULUM", left, y + 2, "#b38b4d");
  font(21, 900);
  text("Expression of Interest", left, y + 17, "#2e1b4d");
  font(9.5, 600);
  text("School Application Form · Stage 1", left, y + 45, "#5b3490");
  y += 72;
  paragraph("School Curriculum and Standards Authority (SCSA) International · Government of Western Australia", M, W - M * 2, 8.5, 500, "#555555");
  y += 8;

  for (const s of sections) {
    room(70);
    g.fillStyle = "#f1e9fd";
    g.fillRect(M, y, W - M * 2, 24);
    g.fillStyle = "#4c1d95";
    g.fillRect(M, y, 5, 24);
    font(11.5, 800);
    text(`${s.num}.  ${s.title}`, M + 14, y + 6, "#2e1b4d");
    y += 32;
    if (s.hint) paragraph(s.hint, M, W - M * 2, 8.5, 700, "#b38b4d");
    for (const bullet of s.bullets ?? []) paragraph(`•  ${bullet}`, M + 6, W - M * 2 - 6, 8.8, 500, "#3b2260");
    if (s.bullets) y += 6;

    for (const [label, value] of s.rows) {
      font(8.8, 700);
      const labels = wrap(g, label, 188);
      font(9.5, 500);
      const values = wrap(g, value || "—", W - M * 2 - 204);
      const count = Math.max(labels.length, values.length);
      room(Math.min(count, 6) * 13 + 8);
      for (let i = 0; i < count; i++) {
        room(13);
        font(8.8, 700);
        if (labels[i]) text(labels[i], M, y + 0.5, "#5f5478");
        font(9.5, 500);
        if (values[i]) text(values[i], M + 204, y, "#141b2b");
        y += 13;
      }
      y += 3;
      g.fillStyle = "#ece5f6";
      g.fillRect(M, y, W - M * 2, 0.7);
      y += 5;
    }
    y += 10;
  }

  room(110);
  paragraph("Submitted To", M, W - M * 2, 11.5, 800, "#2e1b4d", 6);
  for (const line of submittedTo) paragraph(line, M, W - M * 2, 9.5, 500, "#141b2b");
  y += 8;
  paragraph(`Note: ${note}`, M, W - M * 2, 8.5, 500, "#6b5320");

  pages.forEach((canvas, i) => {
    g = canvas.getContext("2d")!;
    font(8, 600);
    text("Western Australia Education Network (WAEN) Pakistan", M, H - 28, "#8a7ca6");
    text(`Page ${i + 1} of ${pages.length}`, W - M - 56, H - 28, "#8a7ca6");
  });
  return pages;
}

export function buildEoiPdf(input: PdfInput): Blob {
  const pages = drawPages(input);
  const encoder = new TextEncoder();
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (data: string | Uint8Array) => {
    const bytes = typeof data === "string" ? encoder.encode(data) : data;
    parts.push(bytes);
    length += bytes.length;
  };
  const object = (id: number, body: string, stream?: Uint8Array) => {
    offsets[id] = length;
    push(`${id} 0 obj\n${body}\n`);
    if (stream) {
      push("stream\n");
      push(stream);
      push("\nendstream\n");
    }
    push("endobj\n");
  };

  push("%PDF-1.4\n");
  object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  object(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`);
  pages.forEach((canvas, i) => {
    const page = 3 + i * 3;
    const jpeg = Uint8Array.from(atob(canvas.toDataURL("image/jpeg", 0.9).split(",")[1]), (c) => c.charCodeAt(0));
    const draw = encoder.encode(`q ${W} 0 0 ${H} 0 0 cm /P Do Q`);
    object(page, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${page + 1} 0 R /Resources << /XObject << /P ${page + 2} 0 R >> >> >>`);
    object(page + 1, `<< /Length ${draw.length} >>`, draw);
    object(page + 2, `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
  });

  const size = 3 + pages.length * 3;
  const xref = length;
  push(`xref\n0 ${size}\n0000000000 65535 f \n`);
  for (let id = 1; id < size; id++) push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
  push(`trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts as BlobPart[], { type: "application/pdf" });
}
