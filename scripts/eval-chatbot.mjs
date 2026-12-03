import fs from 'node:fs'
import path from 'node:path'

// Konfigurasi endpoint, file input pertanyaan, file output CSV, dan jeda antar pertanyaan
const API_URL = process.env.API_URL || 'http://localhost:3000/api/ai-chat'
const QUESTIONS_PATH =
  process.env.EVAL_QUESTIONS || path.join(process.cwd(), 'data', 'eval-questions.json')
const OUTPUT_CSV_PATH =
  process.env.EVAL_OUTPUT || path.join(process.cwd(), 'eval-results.csv')
const DELAY_MS = 5000 // Jeda minimal 5 detik agar aman dari rate limit (15 permintaan/menit)

// Helper jeda sederhana menggunakan Promise
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Helper untuk mengamankan nilai agar format CSV tetap valid meski berisi koma, tanda kutip, atau baris baru
function escapeCsv(value) {
  const text = String(value ?? '')
  if (text.includes('"') || text.includes(',') || text.includes('\n') || text.includes('\r')) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

async function main() {
  // 1. Baca daftar pertanyaan evaluasi dari JSON
  const rawJson = fs.readFileSync(QUESTIONS_PATH, 'utf-8')
  const questions = JSON.parse(rawJson)

  if (!Array.isArray(questions) || questions.length === 0) {
    console.error('File data/eval-questions.json kosong atau formatnya tidak valid.')
    process.exit(1)
  }

  console.log(`Memulai evaluasi ${questions.length} pertanyaan ke ${API_URL}...`)
  console.log(`Jeda antar pertanyaan: ${DELAY_MS / 1000} detik.\n`)

  const headers = [
    'id',
    'kategori',
    'pertanyaan',
    'jawaban',
    'source',
    'status HTTP',
    'waktu respons (ms)',
    'tanggal',
    'nama model',
    'finishReason'
  ]
  const rows = [headers.map(escapeCsv).join(',')]

  // 2. Kirim pertanyaan satu per satu tanpa penilaian otomatis (penilaian dilakukan manual)
  for (let i = 0; i < questions.length; i++) {
    const item = questions[i]
    const tanggal = new Date().toISOString()
    const startTime = Date.now()

    let jawaban = ''
    let source = ''
    let statusHttp = ''
    let namaModel = ''
    let finishReason = ''

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: item.pertanyaan,
          history: []
        })
      })

      statusHttp = String(response.status)
      const data = await response.json().catch(() => ({}))

      if (response.ok) {
        jawaban = data.reply || ''
        source = data.source || ''
        namaModel = data.model || (source === 'gemini' ? 'gemini-flash-lite-latest' : source)
        finishReason = data.finishReason || '-'
      } else {
        jawaban = data.error || data.reply || `HTTP ${response.status}`
        source = data.source || 'error'
        namaModel = data.model || '-'
        finishReason = data.finishReason || '-'
      }
    } catch (error) {
      statusHttp = 'NETWORK_ERROR'
      source = 'error'
      namaModel = '-'
      finishReason = '-'
      jawaban = error instanceof Error ? error.message : String(error)
    }

    const waktuResponsMs = Date.now() - startTime

    rows.push(
      [
        item.id,
        item.kategori,
        item.pertanyaan,
        jawaban,
        source,
        statusHttp,
        waktuResponsMs,
        tanggal,
        namaModel,
        finishReason
      ]
        .map(escapeCsv)
        .join(',')
    )

    console.log(
      `[${i + 1}/${questions.length}] #${item.id} (${item.kategori}) -> HTTP ${statusHttp} | ${source} | ${finishReason} | ${waktuResponsMs} ms`
    )

    // Tunggu minimal 5 detik sebelum pertanyaan berikutnya
    if (i < questions.length - 1) {
      await sleep(DELAY_MS)
    }
  }

  // 3. Tulis hasil evaluasi ke file CSV (pakai UTF-8 BOM agar rapi dibuka di Microsoft Excel)
  fs.mkdirSync(path.dirname(OUTPUT_CSV_PATH), { recursive: true })
  const csvContent = '\uFEFF' + rows.join('\n')
  fs.writeFileSync(OUTPUT_CSV_PATH, csvContent, 'utf-8')

  console.log(`\nSelesai! Hasil evaluasi tersimpan di: ${OUTPUT_CSV_PATH}`)
}

main().catch((err) => {
  console.error('Gagal menjalankan evaluasi:', err)
  process.exit(1)
})
