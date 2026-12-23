import { approximateTextWidth, downloadPdfBytes, latinText, MARGIN, PAGE_HEIGHT, PAGE_WIDTH, PdfDocument, wrapText } from './monthlyReportPdf.ts'

export interface MeetingPdfTask {
  task: string
  pic: string
  dueLabel: string
  done: boolean
}

export interface MeetingPdfTopic {
  problem: string
  solution: string
  tasks: MeetingPdfTask[]
}

export interface MeetingPdfInput {
  title: string
  dateLabel: string
  topics: MeetingPdfTopic[]
}

const INK: [number, number, number] = [23, 32, 25]
const MUTED: [number, number, number] = [101, 119, 140]
const RULE: [number, number, number] = [205, 214, 230]
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2
const CONTENT_BOTTOM = MARGIN + 14

/**
 * Notulensi dicetak sebagai blok teks mengalir, bukan tabel: bahasan dan
 * keputusan bisa sepanjang beberapa kalimat, sedangkan sel tabel memotongnya
 * dengan elipsis tanpa ada yang menyadari -- dan yang terpotong justru
 * keputusannya.
 */
export function buildMeetingPdfBytes(input: MeetingPdfInput): Uint8Array {
  const pdf = new PdfDocument()

  const drawTitle = () => {
    const title = latinText(input.title)
    const sub = latinText(input.dateLabel)
    pdf.text(title, (PAGE_WIDTH - approximateTextWidth(title, 14)) / 2, PAGE_HEIGHT - MARGIN - 12, 14, true, INK)
    pdf.text(sub, (PAGE_WIDTH - approximateTextWidth(sub, 9)) / 2, PAGE_HEIGHT - MARGIN - 27, 9, true, MUTED)
    pdf.cursorY = PAGE_HEIGHT - MARGIN - 48
  }

  drawTitle()

  const block = (value: string, size: number, bold: boolean, rgb: [number, number, number], indent = 0) => {
    const lineHeight = size * 1.45
    for (const line of wrapText(value, CONTENT_WIDTH - indent, size, 200)) {
      if (pdf.cursorY - lineHeight < CONTENT_BOTTOM) {
        pdf.addPage()
        drawTitle()
      }
      pdf.text(line, MARGIN + indent, pdf.cursorY - size, size, bold, rgb)
      pdf.cursorY -= lineHeight
    }
  }

  input.topics.forEach((topic, index) => {
    block(`${index + 1}. ${topic.problem || 'Bahasan tanpa catatan'}`, 10, true, INK)
    pdf.cursorY -= 2
    block(topic.solution || 'Keputusan belum dicatat.', 8.5, false, MUTED, 16)
    if (topic.tasks.length) pdf.cursorY -= 4
    for (const task of topic.tasks) {
      const meta = [task.pic, task.dueLabel ? `batas ${task.dueLabel}` : 'tanpa batas', task.done ? 'selesai' : 'belum selesai'].join(' - ')
      block(`${task.done ? '[v]' : '[ ]'} ${task.task} (${meta})`, 8, false, INK, 16)
    }
    if (!topic.tasks.length) block('Tidak ada tugas untuk bahasan ini.', 8, false, MUTED, 16)
    pdf.cursorY -= 8
    if (index < input.topics.length - 1) {
      pdf.fillRect(MARGIN, pdf.cursorY, CONTENT_WIDTH, 0.6, RULE)
      pdf.cursorY -= 10
    }
  })

  if (!input.topics.length) block('Notulensi ini belum memuat bahasan.', 9, false, MUTED)

  return pdf.toBytes()
}

export function downloadMeetingPdf(input: MeetingPdfInput, filename: string): void {
  downloadPdfBytes(buildMeetingPdfBytes(input), filename)
}
