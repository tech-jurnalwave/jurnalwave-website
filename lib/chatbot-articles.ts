import { prisma } from '@/lib/prisma'

// Batas waktu maksimal (3 detik) untuk pencarian artikel agar chat tidak tertahan saat database lambat
export const ARTICLE_SEARCH_TIMEOUT_MS = 3000

// Daftar kata umum (stopword) bahasa Indonesia yang diabaikan saat mengambil kata kunci
const STOPWORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 'dengan', 'atau',
  'pada', 'ada', 'apa', 'saja', 'tentang', 'bagaimana', 'apakah', 'berapa',
  'dimana', 'mana', 'siapa', 'kapan', 'kenapa', 'mengapa', 'bisa', 'mau',
  'cari', 'tolong', 'dong', 'ya', 'nih', 'sih', 'kak', 'min', 'info',
  'berita', 'artikel', 'terbaru', 'hari', 'jurnalwave',
  'baru', 'paling', 'ringkas', 'terkini'
])

// Pemetaan sinonim kata kunci ke nilai kolom category yang ada di database (tech, sport, dll.)
const CATEGORY_SYNONYMS: Record<string, string> = {
  teknologi: 'tech',
  game: 'tech',
  gadget: 'tech',
  olahraga: 'sport'
}

export interface ChatbotArticleSummary {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
}

/**
 * Mengambil kata kunci sederhana dari pertanyaan pengguna.
 * Menghapus tanda baca, kata terlalu pendek (< 3 huruf), dan stopword umum.
 */
export function extractKeywords(query: string): string[] {
  const cleaned = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length >= 3 && !STOPWORDS.has(word))

  // Hilangkan duplikat dan batasi maksimal 5 kata kunci agar query tetap ringan
  return Array.from(new Set(cleaned)).slice(0, 5)
}

/**
 * Mencari maksimal 5 artikel terbit yang relevan dengan kata kunci pertanyaan
 * melalui pencocokan Prisma `contains` pada judul, excerpt, dan kategori.
 * Jika tidak ada yang cocok, fallback mengambil 3 artikel terbit terbaru.
 */
export async function searchRelevantArticles(
  query: string
): Promise<ChatbotArticleSummary[]> {
  const keywords = extractKeywords(query)

  // Filter status terbit dievaluasi dengan waktu saat fungsi dipanggil
  const publishedFilter = {
    OR: [
      { status: 'published' },
      {
        AND: [
          { status: 'scheduled' },
          { scheduledAt: { lte: new Date() } }
        ]
      }
    ]
  }

  // Jika ada kata kunci, perluas dengan sinonim kategori DB lalu cari di title, excerpt, atau category
  if (keywords.length > 0) {
    const expandedKeywords = Array.from(
      new Set([
        ...keywords,
        ...keywords.map((kw) => CATEGORY_SYNONYMS[kw]).filter(Boolean)
      ])
    )

    const keywordConditions = expandedKeywords.flatMap((kw) => [
      { title: { contains: kw, mode: 'insensitive' as const } },
      { excerpt: { contains: kw, mode: 'insensitive' as const } },
      { category: { contains: kw, mode: 'insensitive' as const } }
    ])

    const matchedArticles = await prisma.article.findMany({
      where: {
        AND: [publishedFilter, { OR: keywordConditions }]
      },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        category: true
      },
      orderBy: { createdAt: 'desc' },
      take: 5
    })

    if (matchedArticles.length > 0) {
      return matchedArticles
    }
  }

  // Fallback: jika tidak ada kata kunci atau tidak ada yang cocok, ambil 3 artikel terbaru
  return prisma.article.findMany({
    where: publishedFilter,
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      category: true
    },
    orderBy: { createdAt: 'desc' },
    take: 3
  })
}

/**
 * Memanggil searchRelevantArticles dengan batas waktu (default 3 detik).
 * Jika waktu habis atau terjadi error database, kembalikan array kosong agar chat tetap berjalan.
 */
export async function searchRelevantArticlesWithTimeout(
  query: string,
  timeoutMs: number = ARTICLE_SEARCH_TIMEOUT_MS
): Promise<ChatbotArticleSummary[]> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  try {
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error(`Batas waktu pencarian artikel (${timeoutMs} ms) terlampaui`))
      }, timeoutMs)
    })

    return await Promise.race([searchRelevantArticles(query), timeoutPromise])
  } catch (error) {
    console.warn('Pencarian artikel dilewati karena timeout/error:', error)
    return []
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
  }
}
