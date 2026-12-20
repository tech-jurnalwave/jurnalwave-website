# Verifikasi Data Lokal Sukabumi (`data/sukabumiKnowledge.ts` & `SYSTEM_PROMPT`)

Dokumen ini mencatat hasil verifikasi faktual terhadap seluruh entri di `SUKABUMI_CAFES` dan `SUKABUMI_CULINARY` pada `data/sukabumiKnowledge.ts`, kawasan Dago (`Jl. Ir. H. Juanda`), serta klaim geografis pada `SYSTEM_PROMPT`.

- **Tanggal akses & verifikasi**: `2026-12-07`
- **Aturan status**: Sebuah entri berstatus **TERVERIFIKASI** hanya jika minimal **2 sumber independen** cocok mengenai nama dan alamat/lokasinya. Selain itu berstatus **TIDAK TERVERIFIKASI** dan dihapus dari daftar aktif.

---

## 1. Tabel Hasil Verifikasi `SUKABUMI_CAFES` & Kawasan Dago

| Nama (di data lama) | Status | Alamat / Area Hasil Verifikasi | URL Sumber (Minimal 2 untuk TERVERIFIKASI) | Tanggal Akses | Catatan |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Habit Coffee** | **TERVERIFIKASI** *(dikoreksi Tahap 10)* | Cabang 1 (Kota): Jl. Bhayangkara No. 91, Kota Sukabumi. Cabang 2 (Selabintana): Jl. Ciaul / Jl. Selabintana, Desa Sudajaya Girang, Kec. Sukabumi, Kab. Sukabumi. | 1. https://radarsukabumi.com/ekonomi/habit-coffee-sukabumi-seruput-kopi-dengan-suasana-tengah-hutan/ <br> 2. https://wanderboat.ai/restaurants/indonesia/sukabumi/habit-coffee/PRjPDLftQFyXSjtT60sXRA <br> 3. https://kumparan.com/seputar-bandung/3-tempat-nongkrong-sukabumi-untuk-ngopi-santai-23r1h1pwuat | 2026-12-09 | Pada Tahap 10 ditemukan kontradiksi administratif pada sumber tidak resmi (`wanderboat.ai`) yang menulis `Selabatu, Kec. Gunungpuyuh` (padahal Kel. Selabatu masuk Kec. Cikole). Karena sumber resmi Pemkot tidak memastikan kelurahan persil No. 91, kelurahan dan kecamatan dihapus menjadi `Jl. Bhayangkara No. 91, Kota Sukabumi`. |
| **Kopi D'Cikole** | **TIDAK TERVERIFIKASI** *(dihapus)* | TIDAK DITEMUKAN | TIDAK DITEMUKAN | 2026-12-07 | Penelusuran tidak menemukan kedai kopi bernama "Kopi D'Cikole" di Sukabumi. Dihapus dari daftar aktif. |
| **Selabintana Coffee & Eatery** | **TIDAK TERVERIFIKASI** *(dihapus)* | TIDAK DITEMUKAN di Sukabumi (kafe bernama *Selabintana Coffee* berada di Purwakarta) | TIDAK DITEMUKAN (untuk lokasi Sukabumi) | 2026-12-07 | Di kawasan Selabintana ada kafe lain (mis. Mokopi Jungle, D'Green Resto & Coffee, Di Bawah Langit Selabintana), tetapi bukan "Selabintana Coffee & Eatery". Dihapus dari daftar aktif. |
| **Kopi Nako Kebon Jati** | **TIDAK TERVERIFIKASI** *(dihapus dari data Sukabumi)* | Berlokasi di Kab. Bogor: Jl. Perjuangan, Cipayung Datar, Kec. Megamendung, Kab. Bogor. *(Di Sukabumi cabangnya bernama **Kopi Nako Sukabumi** di Jl. Mayor Mahmud, Sukajaya, Kec. Cikole, Kota Sukabumi)* | 1. https://bogorelax.com/2024/09/27/kopi-nako-kebon-jati/ <br> 2. https://kafeepos.com/kafe/sukabumi/kopi-nako-sukabumi <br> 3. https://www.jajandolan.com/2023/09/kopi-nako-sukabumi-lokasi-dan-harga-menu.html | 2026-12-07 | Entri lama salah mencampur nama cabang Bogor (*Kopi Nako Kebon Jati*) ke lokasi Sukabumi. Entri `Kopi Nako Kebon Jati` dihapus dari daftar aktif. |
| **Pine Forest Cafe** | **TIDAK TERVERIFIKASI** *(dihapus)* | TIDAK DITEMUKAN di Sukabumi | TIDAK DITEMUKAN | 2026-12-07 | Nama kafe bertema pinus di Sukabumi tidak cocok dengan "Pine Forest Cafe" (nama sejenis merujuk wilayah lain seperti Lembang). Dihapus dari daftar aktif. |
| **Mokopi Sukabumi** | **TERVERIFIKASI** *(dikoreksi)* | 1. **Mokopi Jalur**: Jl. Tangkil – Agrabinta (Jalan Lingkar Selatan), Sukakarya, Kec. Warudoyong, Kota Sukabumi. <br> 2. **Mokopi Jungle**: Jl. Selabintana No. Km. 6, Sudajaya Girang, Kec. Sukabumi, Kab. Sukabumi. | 1. https://sukabumiku.id/mokopi-tempat-nongkrong-asyik-bersantai-di-sukabumi/ <br> 2. https://www.jajandolan.com/2024/01/mokopi-jalur-sukabumi-lokasi-dan-harga.html <br> 3. https://henihikmayanifauzia.com/kafe-mokopi-jalur-tempat-ngopi-di-sukabumi/ <br> 4. https://www.detik.com/jabar/kuliner/d-6110860/5-kafe-hits-di-sukabumi-cocok-buat-nongkrong-di-akhir-pekan | 2026-12-07 | Data lama (`Jl. Bhayangkara / Tipar` dan klaim "bukan di Cikole/Selabintana") **keliru**. Cabang Mokopi Bhayangkara/Tipar tidak ditemukan; Mokopi justru memiliki cabang di **Jalan Lingkar Selatan (Mokopi Jalur)** dan **Selabintana (Mokopi Jungle)**. |
| **Anatomi Coffee** | **TIDAK TERVERIFIKASI** *(dihapus)* | TIDAK DITEMUKAN di Sukabumi (berada di Jl. Merdeka No. 64, Kota Bandung) | 1. https://opendata.bandung.go.id/api/bigdata/dinas_kebudayaan_dan_pariwisata/data_rumah_makan_restoran_cafe_di_kota_bandung?download=csv | 2026-12-07 | Entri ini berada di Kota Bandung, bukan Sukabumi. Dihapus dari daftar aktif. |
| **Kawasan Pedestrian Dago (Jl. Ir. H. Juanda)** | **TIDAK TERVERIFIKASI sebagai pusat street food/kafe aktif saat ini** *(direlokasi; dihapus dari `SUKABUMI_CAFES`)* | Jl. Ir. H. Juanda dulunya merupakan kawasan PKL/kuliner jalanan ("Dago Sukabumi"), namun Pemkot Sukabumi telah **merelokasi PKL ke Jl. Dewi Sartika** (belakang Balai Kota Sukabumi). | 1. https://www.sukabumiupdate.com/peristiwa/99983/goodbye-dago-menggema-di-wisata-kuliner-pedestrian-djuanda-kota-sukabumi <br> 2. https://lingkarpena.id/pedestrian-dago-surga-kuliner-street-food-di-bulan-ramadhan/ | 2026-12-07 | Bukan lagi pusat *street food* / *street coffee* harian yang aktif di Jl. Ir. H. Juanda. Dihapus dari `SUKABUMI_CAFES` dan deskripsi kawasan pada `SUKABUMI_REGIONS` serta `SYSTEM_PROMPT` diperbarui. |

---

## 2. Tabel Hasil Verifikasi `SUKABUMI_CULINARY`

| Nama (di data lama) | Status | Alamat / Area Hasil Verifikasi | URL Sumber (Minimal 2) | Tanggal Akses | Catatan |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Mochi Lampion (Mochi Kaswari)** | **TERVERIFIKASI** *(dikoreksi Tahap 10)* | Gg. Kaswari, Jl. Bhayangkara, Kel. Selabatu, Kec. Cikole, Kota Sukabumi | 1. https://www.visitsukabumi.com/place/mochi-kaswari-lampion <br> 2. https://www.sukabumiupdate.com/food-travel/119982/3-rekomendasi-toko-mochi-di-sukabumi-ada-yang-berdiri-sejak-tahun-1964 <br> 3. https://www.redaksitoday.com/kuliner/34468340/berada-di-gang-dan-tempat-jualan-di-rumah-mochi-lampion-gang-kaswari-makanan-ringan-legendaris-kota-sukabumi | 2026-12-09 | Masih beroperasi. Sumber independen berbeda soal nomor gang (`No. 1` pada visitsukabumi.com vs `Gang Kaswari I No. 1` dan `Gang Kaswari II No. 19` pada redaksitoday.com), sehingga nomor gang dihilangkan menjadi `Gg. Kaswari, Jl. Bhayangkara`. |
| **Bubur Ayam Bunut Siliwangi** | **TERVERIFIKASI** *(tahun dikoreksi ke 1979)* | Jl. Siliwangi No. 93, Kel. Cikole, Kec. Cikole, Kota Sukabumi | 1. https://food.detik.com/warung-makan/d-8762764/bubur-ayam-sukabumi-ini-eksis-sejak-1979-topping-ayam-kampungnya-royal <br> 2. https://www.idntimes.com/food/dining-guide/rekomendasi-bubur-ayam-di-sukabumi-c1c2-01-3ln1w-7wyz7v | 2026-12-07 | Alamat cocok. Soal tahun berdiri: `food.detik.com` dan artikel di database JurnalWave sama-sama menyebut **1979** (ada juga sumber lain menyebut 1981). Diputuskan memakai **1979** agar konsisten dengan artikel JurnalWave dan sumber media independen. |
| **Bubur Ayam Odeon** | **TERVERIFIKASI** *(alamat dikoreksi)* | Jl. Pajagalan No. 33 (sekitar No. 33–36), Kel. Nyomplong, Kec. Warudoyong, Kota Sukabumi (kawasan Odeon) | 1. https://buburodeon.com/kontak/ <br> 2. https://herstory.co.id/read10014/sarapan-nikmat-dengan-bubur-ayam-odeon-khas-sukabumi-intip-resepnya-yuk | 2026-12-07 | Masih beroperasi sejak 1959. Alamat lama (`Jl. Danalaya No. 1`) **keliru**; alamat resmi sebenarnya di **Jl. Pajagalan No. 33, Nyomplong, Warudoyong**. |
| **Sekoteng Singapore Sukabumi** | **TERVERIFIKASI** *(alamat dilengkapi)* | Sekitar Jl. Jenderal Ahmad Yani No. 293 (perempatan lampu merah Jl. Ahmad Yani – Jl. Gudang – Jl. Otista), Kel. Kebonjati, Kec. Cikole, Kota Sukabumi | 1. https://www.liputan6.com/regional/read/5725108/mengenal-sekoteng-singapore-kuliner-hits-dan-legendaris-di-sukabumi <br> 2. https://gofood.co.id/sukabumi/restaurant/siekuoteng-singapore-lampu-merah-a-yani-0ce4001d-edf0-443b-a9d0-f177cb31c8aa <br> 3. https://www.traveloka.com/id-id/explore/destination/minuman-khas-sukabumi/1007881?utm_id=YAYGNHV0 | 2026-12-07 | Masih beroperasi sore–malam hari di area perempatan lampu merah Jl. Ahmad Yani. |
| **Rumah Makan Cikole** | **TERVERIFIKASI** *(alamat dilengkapi)* | Jl. Cikole Dalam No. 34, Kel. Cikole, Kec. Cikole, Kota Sukabumi | 1. https://gofood.co.id/sukabumi/restaurant/rm-cikole-ayam-tulang-lunak-sukabumi-6785e04d-43b8-43d9-ac2c-dd8279779d76 <br> 2. https://wanderboat.ai/restaurants/indonesia/sukabumi/rumah-makan-cikole-sukabumi/xHZRBsBDRQ2BVVW_Ob3qXw | 2026-12-07 | Masih beroperasi; terkenal dengan menu ayam tulang lunak serta masakan Sunda. |
| **Bandros Atta** *(Bandros Ata)* | **TERVERIFIKASI** | Jl. Gudang, Kel. Kebonjati, Kec. Cikole, Kota Sukabumi | 1. https://www.sukabumiupdate.com/food-travel/120733/5-rekomendasi-bandros-enak-di-sukabumi-rasanya-lezat-dan-bikin-nagih <br> 2. https://gofood.co.id/sukabumi/restaurant/bandros-ata-sukabumi-8405c58e-5c1f-4283-9efa-f6cf7f972249?source=chiefeaterdotcom <br> 3. https://henihikmayanifauzia.com/bandros-ata/ | 2026-12-07 | Masih beroperasi (sore–malam hari) di Jl. Gudang, Kebonjati. |
| **Nasi Uduk Mamih Ungu** | **TERVERIFIKASI** | Jl. Brawijaya No. 16, Kel. Sriwidari, Kec. Gunungpuyuh, Kota Sukabumi | 1. https://www.detik.com/jabar/kuliner/d-6061765/sedap-nikmat-nasi-uduk-ungu-ikon-kota-sukabumi-unik-enak <br> 2. https://bubuh.id/stories/restoran-mamih-ungu-sukabumi-tempat-nongkrong-ngopi-makan-di-sukabumi | 2026-12-07 | Masih beroperasi sebagai restoran keluarga & kafe. |

---

## 3. Verifikasi Fakta Geografis & Pertanyaan Khusus (Bagian A.3)

1. **(a) Kecamatan Cikole, Kota Sukabumi & Karakter Wilayahnya**:
   - **Sumber**: Portal resmi Kecamatan Cikole Pemkot Sukabumi (https://kecamatancikole.sukabumikota.go.id/home/) & Wikipedia (https://id.wikipedia.org/wiki/Cikole,_Sukabumi).
   - **Fakta**: Cikole adalah kecamatan di bagian utara **Kota Sukabumi** (luas sekitar 620,60 ha / 7,08 km², terdiri dari 6 kelurahan: Cikole, Cisarua, Gunungparang, Kebonjati, Selabatu, Subangjaya). Secara geografis Kota Sukabumi berada di lereng kaki Gunung Gede–Pangrango (~584–770 mdpl), namun karakter utama Kecamatan Cikole adalah **pusat pemerintahan (Balai Kota, DPRD), perdagangan, jasa, pendidikan, dan kesehatan** ("jantung kota"), **bukan** kawasan hutan pinus/pegunungan seperti yang diklaim pada data dan prompt lama.

2. **(b) Lokasi Kawasan Selabintana**:
   - **Sumber**: IDN Times (https://www.idntimes.com/travel/destination/selabintana-sukabumi-lokasi-harga-tiket-dan-tips-wisata-01-lssck-7sqv5v) & Rumah123 (https://www.rumah123.com/explore/kota-sukabumi/selabintana/).
   - **Fakta**: Kawasan wisata Selabintana secara administratif berada di **Kecamatan Sukabumi, Kabupaten Sukabumi** (kawasan utara kaki Gunung Gede Pangrango, Desa Sudajaya Girang / Perbawati), berbeda wilayah administratif dari Kecamatan Cikole, Kota Sukabumi.

3. **(c) Cabang Mokopi di Sukabumi (termasuk Mokopi Jungle)**:
   - **Sumber**: Sukabumiku.id (https://sukabumiku.id/mokopi-tempat-nongkrong-asyik-bersantai-di-sukabumi/), Detik Jabar (https://www.detik.com/jabar/kuliner/d-6110860/5-kafe-hits-di-sukabumi-cocok-buat-nongkrong-di-akhir-pekan), Jajan Dolan (https://www.jajandolan.com/2024/01/mokopi-jalur-sukabumi-lokasi-dan-harga.html).
   - **Fakta**: Terdapat 2 cabang yang terverifikasi:
     - **Mokopi Jalur**: Jl. Tangkil – Agrabinta (Jalan Lingkar Selatan), Sukakarya, Kec. Warudoyong, Kota Sukabumi.
     - **Mokopi Jungle**: Jl. Selabintana No. Km. 6, Sudajaya Girang, Kec. Sukabumi, Kabupaten Sukabumi.
   - Klaim lama di `SYSTEM_PROMPT` bahwa *"Mokopi ada di Jl. Bhayangkara / Tipar dan tidak ada di Cikole/Selabintana"* **tidak terbukti** dan sudah dihapus.

4. **(d) Tahun Berdiri Bubur Ayam Bunut Siliwangi**:
   - **Sumber**: Detik Food menyebut **1979** (https://food.detik.com/warung-makan/d-8762764/bubur-ayam-sukabumi-ini-eksis-sejak-1979-topping-ayam-kampungnya-royal); sumber profil lain di Scribd menyebut **1981** (https://id.scribd.com/document/743409180/Safira-Fauziah-J1301211005-Q2-Tugas-1-TPMC).
   - **Keputusan**: Menggunakan **1979** agar konsisten dengan artikel di database JurnalWave sekaligus didukung oleh sumber media independen `food.detik.com`.

---

## 4. Ringkasan Entri yang Dihapus dari Daftar Aktif (`data/sukabumiKnowledge.ts`)

1. `Kopi D'Cikole` (TIDAK DITEMUKAN)
2. `Selabintana Coffee & Eatery` (TIDAK DITEMUKAN di Sukabumi)
3. `Kopi Nako Kebon Jati` (Berlokasi di Megamendung, Kab. Bogor, bukan Sukabumi)
4. `Pine Forest Cafe` (TIDAK DITEMUKAN di Sukabumi)
5. `Anatomi Coffee` (Berlokasi di Kota Bandung, bukan Sukabumi)
6. `Kawasan Pedestrian Dago (Street Coffee)` (PKL jalanan di Jl. Ir. H. Juanda telah direlokasi ke Jl. Dewi Sartika)

---

## 5. Audit Konsistensi Kelurahan–Kecamatan (Tahap 10, `2026-12-09`)

Seluruh pasangan kelurahan/desa dan kecamatan pada alamat aktif diperiksa terhadap sumber resmi administratif:

| Wilayah di Data | Pasangan Kelurahan/Desa & Kecamatan | Status | Sumber Resmi |
| :--- | :--- | :--- | :--- |
| **Habit Coffee (Cabang Kota)** | Sebelumnya: `Kel. Selabatu, Kec. Gunungpuyuh` -> Dikoreksi menjadi `Jl. Bhayangkara No. 91, Kota Sukabumi` | **Diperbaiki** *(kelurahan & kecamatan dihapus)* | https://id.wikipedia.org/wiki/Selabatu,_Cikole,_Sukabumi (Selabatu masuk Kec. Cikole, bukan Kec. Gunungpuyuh) |
| **Mochi Lampion, Bubur Bunut, RM Cikole** | `Kel. Selabatu` / `Kel. Cikole` → `Kec. Cikole, Kota Sukabumi` | **Cocok** | https://kecamatancikole.sukabumikota.go.id/home/ & https://id.wikipedia.org/wiki/Selabatu,_Cikole,_Sukabumi |
| **Sekoteng Singapore, Bandros Atta** | `Kel. Kebonjati` → `Kec. Cikole, Kota Sukabumi` | **Cocok** | https://kecamatancikole.sukabumikota.go.id/home/ & https://id.wikipedia.org/wiki/Cikole,_Sukabumi |
| **Nasi Uduk Mamih Ungu** | `Kel. Sriwidari` → `Kec. Gunungpuyuh, Kota Sukabumi` | **Cocok** | https://kelurahansriwidari.sukabumikota.go.id/letak-geografis-kelurahan-sriwidari/ & https://id.wikipedia.org/wiki/Sriwidari,_Gunungpuyuh,_Sukabumi |
| **Bubur Ayam Odeon** | `Kel. Nyomplong` → `Kec. Warudoyong, Kota Sukabumi` | **Cocok** | https://id.wikipedia.org/wiki/Nyomplong,_Warudoyong,_Sukabumi |
| **Mokopi Jalur** | `Kel. Sukakarya` → `Kec. Warudoyong, Kota Sukabumi` | **Cocok** | https://id.wikipedia.org/wiki/Sukakarya,_Warudoyong,_Sukabumi |
| **Mokopi Jungle & Habit Coffee (Selabintana)** | `Desa Sudajaya Girang` → `Kec. Sukabumi, Kab. Sukabumi` | **Cocok** | https://id.wikipedia.org/wiki/Sudajaya_Girang,_Sukabumi,_Sukabumi |
