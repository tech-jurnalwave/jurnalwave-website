import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { clearServerJobsCache, formatJobFromDb, fetchJobs } from '@/lib/jobs';
import { deleteFromCloudinary } from '@/lib/cloudinary';
import { DUMMY_JOBS } from '@/data/dummyJobs';

export const dynamic = 'force-dynamic';

// GET /api/jobs - Mengambil semua lowongan kerja
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const getAll = searchParams.get('all') === 'true';

    if (getAll) {
      const dbJobs = await prisma.job.findMany({
        orderBy: { createdAt: 'desc' },
      });
      const finalJobs = dbJobs.length > 0 ? dbJobs.map(formatJobFromDb) : [];
      return NextResponse.json(
        {
          success: true,
          count: finalJobs.length,
          data: finalJobs,
        },
        {
          headers: {
            'Cache-Control': 'no-store, must-revalidate',
          },
        }
      );
    }

    const jobs = await fetchJobs();
    return NextResponse.json(
      { success: true, count: jobs.length, data: jobs },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    );
  } catch (err) {
    console.warn('API GET /api/jobs notice:', err);
    const fallback = await fetchJobs();
    return NextResponse.json({ success: true, count: fallback.length, data: fallback });
  }
}

// POST /api/jobs - Menambahkan lowongan kerja baru
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title,
      company,
      logo,
      location,
      region = 'Kota Sukabumi',
      salaryRange,
      type = 'Full-Time',
      education,
      description,
      requirements,
      benefits,
      applyEmail,
      applyUrl,
    } = body;

    if (!title || !company || !location || !description) {
      return NextResponse.json(
        { success: false, message: 'Judul, perusahaan, lokasi, dan deskripsi wajib diisi.' },
        { status: 400 }
      );
    }

    const reqString = Array.isArray(requirements)
      ? JSON.stringify(requirements)
      : typeof requirements === 'string'
      ? requirements
      : '';

    const benString = Array.isArray(benefits)
      ? JSON.stringify(benefits)
      : typeof benefits === 'string'
      ? benefits
      : '';

    let finalDesc = (description || '').trim();
    if (logo && typeof logo === 'string' && logo.trim()) {
      finalDesc = `<!-- LOGO:${logo.trim()} -->\n${finalDesc}`;
    }

    const newJob = await prisma.job.create({
      data: {
        title: title.trim(),
        company: company.trim(),
        location: location.trim(),
        region: region?.trim() || 'Kota Sukabumi',
        salaryRange: salaryRange?.trim() || 'Kompetitif',
        type: type?.trim() || 'Full-Time',
        education: education?.trim() || null,
        description: finalDesc,
        requirements: reqString,
        benefits: benString,
        applyEmail: applyEmail?.trim() || null,
        applyUrl: applyUrl?.trim() || applyEmail?.trim() || null,
        isActive: true,
      },
    });

    clearServerJobsCache();
    revalidatePath('/loker');
    revalidatePath('/jurnal-central/loker');

    return NextResponse.json({
      success: true,
      message: 'Lowongan kerja berhasil ditambahkan ke server database!',
      data: formatJobFromDb(newJob),
    });
  } catch (err) {
    console.error('API POST /api/jobs error:', err);
    return NextResponse.json(
      { success: false, message: 'Gagal menambahkan lowongan ke database server.' },
      { status: 500 }
    );
  }
}

// PUT /api/jobs - Mengubah data lowongan kerja
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      id,
      title,
      company,
      logo,
      location,
      region,
      salaryRange,
      type,
      education,
      description,
      requirements,
      benefits,
      applyEmail,
      applyUrl,
      isActive,
    } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID lowongan wajib disertakan.' },
        { status: 400 }
      );
    }

    const reqString = requirements !== undefined
      ? Array.isArray(requirements)
        ? JSON.stringify(requirements)
        : String(requirements)
      : undefined;

    const benString = benefits !== undefined
      ? Array.isArray(benefits)
        ? JSON.stringify(benefits)
        : String(benefits)
      : undefined;

    let finalDesc: string | undefined = undefined;
    if (description !== undefined) {
      const cleanDesc = (description || '').trim().replace(/<!--\s*LOGO:.*?\s*-->\r?\n?/, '');
      if (logo && typeof logo === 'string' && logo.trim()) {
        finalDesc = `<!-- LOGO:${logo.trim()} -->\n${cleanDesc}`;
      } else {
        finalDesc = cleanDesc;
      }
    }

    const updated = await prisma.job.update({
      where: { id },
      data: {
        title: title?.trim(),
        company: company?.trim(),
        location: location?.trim(),
        region: region?.trim(),
        salaryRange: salaryRange?.trim(),
        type: type?.trim(),
        education: education?.trim(),
        ...(finalDesc !== undefined ? { description: finalDesc } : {}),
        requirements: reqString,
        benefits: benString,
        applyEmail: applyEmail?.trim(),
        applyUrl: applyUrl?.trim() || applyEmail?.trim(),
        isActive: isActive !== undefined ? Boolean(isActive) : undefined,
      },
    });

    clearServerJobsCache();
    revalidatePath('/loker');
    revalidatePath(`/loker/${id}`);
    revalidatePath('/jurnal-central/loker');

    return NextResponse.json({
      success: true,
      message: 'Lowongan kerja berhasil diperbarui!',
      data: formatJobFromDb(updated),
    });
  } catch (err) {
    console.error('API PUT /api/jobs error:', err);
    return NextResponse.json(
      { success: false, message: 'Gagal memperbarui lowongan kerja di database.' },
      { status: 500 }
    );
  }
}

// DELETE /api/jobs - Menghapus lowongan kerja
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID lowongan wajib disertakan.' },
        { status: 400 }
      );
    }

    // Ambil data lowongan sebelum dihapus untuk mendeteksi logo Cloudinary
    const jobToDelete = await prisma.job.findUnique({
      where: { id },
      select: { description: true },
    });

    await prisma.job.delete({
      where: { id },
    });

    clearServerJobsCache();
    revalidatePath('/loker');
    revalidatePath('/jurnal-central/loker');

    // Bersihkan logo dari Cloudinary di background jika ada
    let logoUrl: string | undefined = undefined;
    if (jobToDelete?.description) {
      const logoMatch = jobToDelete.description.match(/<!--\s*LOGO:(.*?)\s*-->/);
      if (logoMatch) logoUrl = logoMatch[1].trim();
    }
    if (logoUrl && logoUrl.includes('res.cloudinary.com')) {
      deleteFromCloudinary(logoUrl).catch((err) =>
        console.warn('Gagal menghapus logo loker dari Cloudinary:', err)
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Lowongan kerja berhasil dihapus dari server database.',
    });
  } catch (err) {
    console.error('API DELETE /api/jobs error:', err);
    return NextResponse.json(
      { success: false, message: 'Gagal menghapus lowongan dari database.' },
      { status: 500 }
    );
  }
}
