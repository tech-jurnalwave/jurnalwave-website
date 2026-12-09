/**
 * SUKABUMI KNOWLEDGE BASE (DATA LOKAL SUKABUMI TERVERIFIKASI)
 * Hanya memuat entri yang terverifikasi minimal 2 sumber independen (per 2026-12-07).
 * Detail verifikasi dan entri yang dihapus dicatat di docs/verifikasi-data.md.
 */

export interface CafeSpot {
  name: string
  area: string
  addressOrZone: string
  concept: string
  highlights: string
  sumber: string[]
  diverifikasi: string
}

export interface CulinarySpot {
  name: string
  type: string
  location: string
  description: string
  sumber: string[]
  diverifikasi: string
}

export interface RegionInfo {
  name: string
  type: 'kota' | 'kabupaten'
  character: string
  landmarks: string[]
}

// 1. ZONASI WILAYAH KOTA & KABUPATEN SUKABUMI
export const SUKABUMI_REGIONS: RegionInfo[] = [
  {
    name: 'Cikole (Kecamatan di Kota Sukabumi)',
    type: 'kota',
    character: 'Kecamatan di bagian utara Kota Sukabumi yang menjadi pusat pemerintahan, perdagangan, jasa, pendidikan, dan kesehatan (jantung kota).',
    landmarks: ['Balai Kota Sukabumi', 'RSUD R. Syamsudin S.H.', 'Bubur Ayam Bunut (Jl. Siliwangi)', 'Mochi Lampion (Gg. Kaswari)', 'Rumah Makan Cikole (Jl. Cikole Dalam)']
  },
  {
    name: 'Dago (Jl. Ir. H. Juanda) & Jl. Dewi Sartika',
    type: 'kota',
    character: 'Kawasan pedestrian Jl. Ir. H. Juanda dulunya dikenal sebagai pusat PKL kuliner jalanan ("Dago Sukabumi"), namun Pemkot Sukabumi telah merelokasi PKL ke Jl. Dewi Sartika (belakang Balai Kota).',
    landmarks: ['Balai Kota Sukabumi', 'Pedestrian Jl. Ir. H. Juanda', 'Kawasan relokasi kuliner Jl. Dewi Sartika']
  },
  {
    name: 'Bhayangkara & Siliwangi (Jalur Protokol Kota)',
    type: 'kota',
    character: 'Koridor perkotaan utama di pusat Kota Sukabumi dengan perkantoran, rumah sakit, sentra kuliner legendaris, dan kedai kopi.',
    landmarks: ['RSUD R. Syamsudin S.H. (Bunut)', 'Bubur Ayam Bunut (Jl. Siliwangi No. 93)', 'Mochi Lampion (Gg. Kaswari)', 'Habit Coffee (Jl. Bhayangkara No. 91)']
  },
  {
    name: 'Ahmad Yani & Kebonjati',
    type: 'kota',
    character: 'Kawasan perniagaan pusat Kota Sukabumi dan kuliner malam.',
    landmarks: ['Jl. Jenderal Ahmad Yani', 'Sekoteng Singapore (perempatan lampu merah Jl. Ahmad Yani)', 'Bandros Atta (Jl. Gudang, Kebonjati)']
  },
  {
    name: 'Warudoyong & Nyomplong',
    type: 'kota',
    character: 'Kawasan perniagaan, permukiman, dan jalur Lingkar Selatan di Kota Sukabumi.',
    landmarks: ['Jl. Pajagalan (kawasan Odeon, Nyomplong)', 'Bubur Ayam Odeon', 'Mokopi Jalur (Jl. Tangkil - Agrabinta / Lingkar Selatan)']
  },
  {
    name: 'Kadudampit & Selabintana (Kabupaten Sukabumi)',
    type: 'kabupaten',
    character: 'Kawasan wisata alam di Kabupaten Sukabumi bagian utara dekat kaki Gunung Gede Pangrango. Selabintana terletak di Kecamatan Sukabumi, Kabupaten Sukabumi.',
    landmarks: ['Situ Gunung Suspension Bridge (Kadudampit)', 'Taman Rekreasi Selabintana (Kec. Sukabumi, Kab. Sukabumi)', 'Mokopi Jungle (Jl. Selabintana Km. 6)']
  }
]

// 2. DAFTAR KAFE TERVERIFIKASI (MINIMAL 2 SUMBER INDEPENDEN)
export const SUKABUMI_CAFES: CafeSpot[] = [
  {
    name: 'Habit Coffee',
    area: 'Perkotaan / Pusat Kota & Selabintana',
    addressOrZone: 'Cabang Kota: Jl. Bhayangkara No. 91, Kota Sukabumi; Cabang Selabintana: Jl. Ciaul - Jl. Selabintana, Desa Sudajaya Girang, Kec. Sukabumi, Kab. Sukabumi.',
    concept: 'Kedai kopi dengan dua lokasi: cabang pertama di pusat kota (Jl. Bhayangkara) dan cabang kedua bernuansa hutan/alam di jalur Selabintana.',
    highlights: 'Kopi dan area santai untuk nongkrong di pusat kota maupun suasana alam terbuka di cabang Selabintana.',
    sumber: [
      'https://radarsukabumi.com/ekonomi/habit-coffee-sukabumi-seruput-kopi-dengan-suasana-tengah-hutan/',
      'https://wanderboat.ai/restaurants/indonesia/sukabumi/habit-coffee/PRjPDLftQFyXSjtT60sXRA',
      'https://kumparan.com/seputar-bandung/3-tempat-nongkrong-sukabumi-untuk-ngopi-santai-23r1h1pwuat'
    ],
    diverifikasi: '2026-12-09'
  },
  {
    name: 'Mokopi Jalur',
    area: 'Perkotaan / Lingkar Selatan (Warudoyong, Kota Sukabumi)',
    addressOrZone: 'Jl. Tangkil - Agrabinta (Jalan Lingkar Selatan), Kel. Sukakarya, Kec. Warudoyong, Kota Sukabumi.',
    concept: 'Kafe bertingkat bergaya industrial modern minimalis di jalur Lingkar Selatan Kota Sukabumi.',
    highlights: 'Kopi susu (Mokosusu), minuman non-kopi, dan camilan dengan area duduk luas.',
    sumber: [
      'https://www.jajandolan.com/2024/01/mokopi-jalur-sukabumi-lokasi-dan-harga.html',
      'https://henihikmayanifauzia.com/kafe-mokopi-jalur-tempat-ngopi-di-sukabumi/',
      'https://sukabumiku.id/mokopi-tempat-nongkrong-asyik-bersantai-di-sukabumi/'
    ],
    diverifikasi: '2026-12-09'
  },
  {
    name: 'Mokopi Jungle',
    area: 'Selabintana (Kec. Sukabumi, Kab. Sukabumi)',
    addressOrZone: 'Jl. Selabintana No. Km. 6, Desa Sudajaya Girang, Kec. Sukabumi, Kabupaten Sukabumi.',
    concept: 'Kafe semi-outdoor yang dikelilingi pepohonan rimbun di jalur Selabintana.',
    highlights: 'Menu kopi dan camilan Mokopi dengan suasana sejuk pepohonan.',
    sumber: [
      'https://www.detik.com/jabar/kuliner/d-6110860/5-kafe-hits-di-sukabumi-cocok-buat-nongkrong-di-akhir-pekan',
      'https://sukabumiku.id/mokopi-tempat-nongkrong-asyik-bersantai-di-sukabumi/'
    ],
    diverifikasi: '2026-12-09'
  }
]

// 3. KULINER KHAS LEGENDARIS SUKABUMI TERVERIFIKASI
export const SUKABUMI_CULINARY: CulinarySpot[] = [
  {
    name: 'Mochi Lampion (Mochi Kaswari)',
    type: 'Oleh-oleh Legendaris',
    location: 'Gg. Kaswari, Jl. Bhayangkara, Kel. Selabatu, Kec. Cikole, Kota Sukabumi',
    description: 'Kue mochi oleh-oleh khas Sukabumi yang dikemas dalam keranjang bambu kecil (besek) dengan aneka isian seperti kacang tanah, durian, cokelat, dan keju.',
    sumber: [
      'https://www.visitsukabumi.com/place/mochi-kaswari-lampion',
      'https://www.sukabumiupdate.com/food-travel/119982/3-rekomendasi-toko-mochi-di-sukabumi-ada-yang-berdiri-sejak-tahun-1964',
      'https://www.redaksitoday.com/kuliner/34468340/berada-di-gang-dan-tempat-jualan-di-rumah-mochi-lampion-gang-kaswari-makanan-ringan-legendaris-kota-sukabumi'
    ],
    diverifikasi: '2026-12-09'
  },
  {
    name: 'Bubur Ayam Bunut Siliwangi',
    type: 'Sarapan & Makan Legendaris',
    location: 'Jl. Siliwangi No. 93, Kel. Cikole, Kec. Cikole, Kota Sukabumi',
    description: 'Bubur ayam legendaris Sukabumi yang berdiri sejak 1979, terkenal dengan suwiran daging ayam kampung melimpah, kuah kaldu gurih, emping, serta pilihan sate pelengkap.',
    sumber: [
      'https://food.detik.com/warung-makan/d-8762764/bubur-ayam-sukabumi-ini-eksis-sejak-1979-topping-ayam-kampungnya-royal',
      'https://www.idntimes.com/food/dining-guide/rekomendasi-bubur-ayam-di-sukabumi-c1c2-01-3ln1w-7wyz7v'
    ],
    diverifikasi: '2026-12-07'
  },
  {
    name: 'Bubur Ayam Odeon',
    type: 'Kuliner Tradisional Legendaris',
    location: 'Jl. Pajagalan No. 33, Kel. Nyomplong, Kec. Warudoyong, Kota Sukabumi',
    description: 'Bubur ayam khas Sukabumi di kawasan Pecinan Odeon yang berdiri sejak 1959, disajikan dengan irisan ayam kampung, sawi asin, tumis kentang, dan kerupuk pangsit.',
    sumber: [
      'https://buburodeon.com/kontak/',
      'https://herstory.co.id/read10014/sarapan-nikmat-dengan-bubur-ayam-odeon-khas-sukabumi-intip-resepnya-yuk'
    ],
    diverifikasi: '2026-12-07'
  },
  {
    name: 'Sekoteng Singapore Sukabumi',
    type: 'Kuliner Malam Penghangat',
    location: 'Sekitar Jl. Jenderal Ahmad Yani No. 293 (perempatan lampu merah Jl. Ahmad Yani), Kel. Kebonjati, Kec. Cikole, Kota Sukabumi',
    description: 'Minuman kuah jahe hangat legendaris yang berjualan sore hingga malam hari dengan isian pacar cina, kolang-kaling, kacang hijau, roti tawar, dan biskuit.',
    sumber: [
      'https://www.liputan6.com/regional/read/5725108/mengenal-sekoteng-singapore-kuliner-hits-dan-legendaris-di-sukabumi',
      'https://gofood.co.id/sukabumi/restaurant/siekuoteng-singapore-lampu-merah-a-yani-0ce4001d-edf0-443b-a9d0-f177cb31c8aa',
      'https://www.traveloka.com/id-id/explore/destination/minuman-khas-sukabumi/1007881?utm_id=YAYGNHV0'
    ],
    diverifikasi: '2026-12-07'
  },
  {
    name: 'Rumah Makan Cikole',
    type: 'Restoran Keluarga',
    location: 'Jl. Cikole Dalam No. 34, Kel. Cikole, Kec. Cikole, Kota Sukabumi',
    description: 'Rumah makan keluarga di Sukabumi yang dikenal dengan menu ayam tulang lunak serta hidangan khas Sunda.',
    sumber: [
      'https://gofood.co.id/sukabumi/restaurant/rm-cikole-ayam-tulang-lunak-sukabumi-6785e04d-43b8-43d9-ac2c-dd8279779d76',
      'https://wanderboat.ai/restaurants/indonesia/sukabumi/rumah-makan-cikole-sukabumi/xHZRBsBDRQ2BVVW_Ob3qXw'
    ],
    diverifikasi: '2026-12-07'
  },
  {
    name: 'Bandros Atta',
    type: 'Jajanan Tradisional Malam',
    location: 'Jl. Gudang, Kel. Kebonjati, Kec. Cikole, Kota Sukabumi',
    description: 'Kue bandros legendaris yang dimasak menggunakan cetakan tradisional dan dijual sore hingga malam hari dengan aneka pilihan rasa.',
    sumber: [
      'https://www.sukabumiupdate.com/food-travel/120733/5-rekomendasi-bandros-enak-di-sukabumi-rasanya-lezat-dan-bikin-nagih',
      'https://gofood.co.id/sukabumi/restaurant/bandros-ata-sukabumi-8405c58e-5c1f-4283-9efa-f6cf7f972249?source=chiefeaterdotcom',
      'https://henihikmayanifauzia.com/bandros-ata/'
    ],
    diverifikasi: '2026-12-07'
  },
  {
    name: 'Nasi Uduk Mamih Ungu',
    type: 'Kuliner Khas Unik',
    location: 'Jl. Brawijaya No. 16, Kel. Sriwidari, Kec. Gunungpuyuh, Kota Sukabumi',
    description: 'Restoran keluarga dan kafe di Sukabumi yang terkenal dengan nasi uduk berwarna ungu alami dari sari buah bit dan ubi ungu.',
    sumber: [
      'https://www.detik.com/jabar/kuliner/d-6061765/sedap-nikmat-nasi-uduk-ungu-ikon-kota-sukabumi-unik-enak',
      'https://bubuh.id/stories/restoran-mamih-ungu-sukabumi-tempat-nongkrong-ngopi-makan-di-sukabumi'
    ],
    diverifikasi: '2026-12-07'
  }
]

// 4. PANDUAN PENGADUAN HALLO JURNAL
export const HALO_JURNAL_GUIDE = {
  portalUrl: '/halo-jurnal',
  laporUrl: '/halo-jurnal/lapor',
  statusUrl: '/halo-jurnal/laporan-saya',
  feedUrl: '/halo-jurnal/feed-publik',
  categories: [
    'Infrastruktur Jalan & Jembatan (Jalan berlubang, aspal rusak)',
    'Penerangan Jalan Umum / PJU (Lampu jalan padam di malam hari)',
    'Kebersihan & Sampah (Tumpukan sampah liar, TPS meluap)',
    'Saluran Air & Drainase (Banjir genangan, gorong-gorong tersumbat)',
    'Pelayanan Publik & Birokrasi Dinas',
    'Ketertiban Umum & Fasilitas Sosial'
  ],
  steps: [
    'Buka halaman web /halo-jurnal/lapor',
    'Tuliskan judul laporan yang jelas dan pilih nama kecamatan di Sukabumi',
    'Unggah bukti foto atau video kondisi nyata di lapangan',
    'Kirim laporan dan simpan tiket laporan',
    'Pantau progres verifikasi redaksi dan tanggapan dinas di /halo-jurnal/laporan-saya'
  ]
}

/**
 * Helper untuk mencari wawasan lokal Sukabumi yang relevan dengan pertanyaan pengunjung.
 */
export function findRelevantSukabumiKnowledge(userQuery: string): string {
  const query = userQuery.toLowerCase()
  const relevantNotes: string[] = []

  // Kata kunci terkait kopi/kafe dan area perkotaan
  const isCafeIntent =
    query.includes('kopi') ||
    query.includes('ngopi') ||
    query.includes('kafe') ||
    query.includes('cafe') ||
    query.includes('nongkrong')
  const isCityQuery =
    query.includes('kota') ||
    query.includes('pusat kota') ||
    query.includes('perkotaan')

  // 1. Cek kafe & kedai kopi yang cocok nama, merek, area, atau pertanyaan area perkotaan
  const mentionedCafes = SUKABUMI_CAFES.filter((cafe) => {
    const nameLower = cafe.name.toLowerCase()
    const areaLower = cafe.area.toLowerCase()

    const matchName =
      query.includes(nameLower) ||
      (query.includes('mokopi') && nameLower.includes('mokopi')) ||
      (query.includes('habit') && nameLower.includes('habit'))

    const matchArea =
      isCafeIntent &&
      ((query.includes('selabintana') && areaLower.includes('selabintana')) ||
        (isCityQuery &&
          (areaLower.includes('perkotaan') || areaLower.includes('pusat kota'))))

    return matchName || matchArea
  })

  if (mentionedCafes.length > 0) {
    relevantNotes.push(
      'Referensi Kafe di Sukabumi:\n' +
        mentionedCafes
          .map(
            (c) =>
              `- ${c.name} (${c.area}): ${c.addressOrZone} ${c.concept} Highlight: ${c.highlights}`
          )
          .join('\n')
    )
  }

  // 2. Cek kuliner legendaris
  const isCulinaryIntent =
    query.includes('kuliner') ||
    query.includes('makan') ||
    query.includes('oleh-oleh') ||
    query.includes('enak') ||
    query.includes('malam') ||
    query.includes('mochi') ||
    query.includes('bubur') ||
    query.includes('sekoteng') ||
    query.includes('bandros') ||
    query.includes('sunda')

  const mentionedCulinary = SUKABUMI_CULINARY.filter(
    (item) =>
      query.includes(item.name.toLowerCase().split(' ')[0]) ||
      query.includes('kuliner') ||
      query.includes('makan') ||
      query.includes('oleh-oleh') ||
      query.includes('enak')
  )

  if (mentionedCulinary.length > 0 && isCulinaryIntent) {
    relevantNotes.push(
      'Referensi Kuliner Sukabumi:\n' +
        mentionedCulinary
          .slice(0, 5)
          .map((cul) => `- ${cul.name} (${cul.location}): ${cul.description}`)
          .join('\n')
    )
  }

  // 3. Cek pengaduan Hallo Jurnal
  if (
    query.includes('lapor') ||
    query.includes('aduan') ||
    query.includes('rusak') ||
    query.includes('jalan') ||
    query.includes('sampah') ||
    query.includes('lampu') ||
    query.includes('pju')
  ) {
    relevantNotes.push(
      'Panduan Resmi Hallo Jurnal:\n- Akses lapor: ' +
        HALO_JURNAL_GUIDE.laporUrl +
        '\n- Akses cek status: ' +
        HALO_JURNAL_GUIDE.statusUrl +
        '\n- Syarat: Foto bukti lapangan, lokasi kecamatan jelas, dan judul aduan.'
    )
  }

  return relevantNotes.join('\n\n')
}
