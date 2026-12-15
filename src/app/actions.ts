// src/app/actions.ts
"use server";

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import { createPublicClient } from '@/utils/supabase/public';
import { notifyIndexNow } from './lib/indexnow';
import { type FormState } from './lib/definitions';
import slugify from 'slugify';

// --- Perubahan di sini fungsi tambah pekerja: ganti 'any' dengan 'FormState' ---
export async function addPekerja(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Akses ditolak. Silakan login terlebih dahulu.' };
  }

  const bahasaAsing = formData.getAll('bahasa_asing') as string[];
  const bahasaLain = formData.get('bahasa_lain_text') as string;
  if (bahasaLain) {
    bahasaAsing.push(bahasaLain);
  }

  // Proses masakan khusus
  const masakanKhusus = formData.get('masakan_khusus_radio') === 'true'
    ? formData.get('masakan_khusus_text') as string
    : null;

  const fotoFile = formData.get('fotoUrl') as File;
  const nama = formData.get('nama') as string;
  const slug = slugify(nama, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });
  const dataToInsert = {
    nama: formData.get('nama') as string,
    slug: slug,
    kategori: formData.get('kategori') as string,
    status: formData.get('status') as string,
    pengalaman: parseInt(formData.get('pengalaman') as string, 10),
    lokasi: formData.get('lokasi') as string,
    deskripsi: formData.get('deskripsi') as string,
    gaji: parseInt(formData.get('gaji') as string, 10),
    keterampilan: formData.get('keterampilan') as string,
    umur: parseInt(formData.get('umur') as string, 10),
    suku: formData.get('suku') as string,
    kekurangan: formData.get('kekurangan') as string,
    pendidikan_terakhir: formData.get('pendidikan_terakhir') as string,
    tinggi_badan: parseInt(formData.get('tinggi_badan') as string, 10) || null,
    berat_badan: parseInt(formData.get('berat_badan') as string, 10) || null,
    bisa_bawa_motor: formData.get('bisa_bawa_motor') === 'true',
    takut_anjing: formData.get('takut_anjing') === 'true',
    status_perkawinan: formData.get('status_perkawinan') as string,
    agama: formData.get('agama') as string,
    bahasa_asing: bahasaAsing, // Simpan sebagai array
    bisa_masak_babi: formData.get('bisa_masak_babi') === 'true',
    masakan_khusus: masakanKhusus,
    keahlian_khusus: formData.get('keahlian_khusus') as string,

  };

  if (!fotoFile || fotoFile.size === 0) {
    return { error: 'Foto pekerja wajib diisi.' };
  }

  const filePath = `public/${Date.now()}_${fotoFile.name}`;
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(filePath, fotoFile, { cacheControl: '31536000', upsert: false });
  if (uploadError) { return { error: `Gagal mengunggah foto: ${uploadError.message}` }; }

  const { data: publicUrlData } = supabase.storage.from('avatars').getPublicUrl(filePath);
  const fotoUrl = publicUrlData.publicUrl;

  const { error: insertError } = await supabase.from('pekerja').insert([{ ...dataToInsert, fotoUrl }]);
  if (insertError) { return { error: `Gagal menyimpan data: ${insertError.message}` }; }

  revalidatePath('/admin/dashboard');
  revalidatePath('/');
  revalidatePath('/pekerja');
  revalidatePath('/sitemap.xml');
  revalidatePath('/products.xml');
  redirect('/admin/dashboard?message=Data pekerja berhasil ditambahkan!');

}

// --- Perubahan di sini fungsi edit pekerja: ganti 'any' dengan 'FormState' ---
export async function updatePekerja(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Akses ditolak. Silakan login terlebih dahulu.' };
  }

  const bahasaAsing = formData.getAll('bahasa_asing') as string[];
  const bahasaLain = formData.get('bahasa_lain_text') as string;
  if (bahasaLain) {
    bahasaAsing.push(bahasaLain);
  }

  // Proses masakan khusus
  const masakanKhusus = formData.get('masakan_khusus_radio') === 'true'
    ? formData.get('masakan_khusus_text') as string
    : null;

  const id = formData.get('id') as string;
  const fotoFile = formData.get('fotoUrl') as File;
  let fotoUrl = formData.get('currentFotoUrl') as string;
  const nama = formData.get('nama') as string;
  const slug = slugify(nama, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });

  if (fotoFile && fotoFile.size > 0 && fotoFile.name && fotoFile.name !== 'undefined') {
    const filePath = `public/${Date.now()}_${fotoFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, fotoFile, { cacheControl: '31536000', upsert: false });
    if (uploadError) { return { error: `Gagal mengunggah foto baru: ${uploadError.message}` }; }
    fotoUrl = supabase.storage.from('avatars').getPublicUrl(filePath).data.publicUrl;
  }

  const dataToUpdate = {
    nama: formData.get('nama') as string,
    slug: slug,
    kategori: formData.get('kategori') as string,
    status: formData.get('status') as string,
    pengalaman: parseInt(formData.get('pengalaman') as string, 10),
    lokasi: formData.get('lokasi') as string,
    deskripsi: formData.get('deskripsi') as string,
    gaji: parseInt(formData.get('gaji') as string, 10),
    keterampilan: formData.get('keterampilan') as string,
    fotoUrl: fotoUrl,
    umur: parseInt(formData.get('umur') as string, 10),
    suku: formData.get('suku') as string,
    kekurangan: formData.get('kekurangan') as string,
    pendidikan_terakhir: formData.get('pendidikan_terakhir') as string,
    tinggi_badan: parseInt(formData.get('tinggi_badan') as string, 10) || null,
    berat_badan: parseInt(formData.get('berat_badan') as string, 10) || null,
    bisa_bawa_motor: formData.get('bisa_bawa_motor') === 'true',
    takut_anjing: formData.get('takut_anjing') === 'true',
    status_perkawinan: formData.get('status_perkawinan') as string,
    agama: formData.get('agama') as string,
    bahasa_asing: bahasaAsing, // Simpan sebagai array
    bisa_masak_babi: formData.get('bisa_masak_babi') === 'true',
    masakan_khusus: masakanKhusus,
    keahlian_khusus: formData.get('keahlian_khusus') as string,
  };

  const { error: updateError } = await supabase.from('pekerja').update(dataToUpdate).eq('id', id);
  if (updateError) { return { error: `Gagal memperbarui data: ${updateError.message}` }; }

  const kategoriSlug = slugify(String(formData.get('kategori') || ''), { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });
  revalidatePath('/admin/dashboard');
  revalidatePath('/');
  revalidatePath('/pekerja');
  if (kategoriSlug && slug) {
    revalidatePath(`/pekerja/${kategoriSlug}/${slug}`);
  }
  revalidatePath('/sitemap.xml');
  revalidatePath('/products.xml');
  // Kirim pesan sukses melalui URL
  redirect('/admin/dashboard?message=Data pekerja berhasil diperbarui!');
}

//hapus pekerja//
export async function deletePekerjaById(id: number, fotoUrl: string | null) {
  "use server";

  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error('Akses ditolak. Silakan login terlebih dahulu.');
  }

  // Hapus dari database
  const { error: deleteError } = await supabase.from('pekerja').delete().eq('id', id);

  if (deleteError) {
    console.error('Direct Delete Error:', deleteError);
    throw new Error(`Gagal menghapus data dari database: ${deleteError.message}`);
  }

  // Hapus dari storage hanya jika fotoUrl ada dan valid
  if (fotoUrl && fotoUrl.includes('/avatars/')) {
    const filePath = fotoUrl.split('/avatars/')[1];
    if (filePath) {
      const { error: storageError } = await supabase.storage.from('avatars').remove([filePath]);

      // JIKA GAGAL HAPUS FILE, LEMPAR ERROR
      if (storageError) {
        console.error("Storage Delete Error:", storageError.message);
        throw new Error(`Data berhasil dihapus, tapi gagal hapus file di storage: ${storageError.message}`);
      }
    }
  }

  revalidatePath('/admin/dashboard');
  revalidatePath('/');
  revalidatePath('/pekerja');
  revalidatePath('/sitemap.xml');
  revalidatePath('/products.xml');
  redirect('/admin/dashboard?message=Data pekerja berhasil dihapus!');
}



export async function updateArtikel(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Akses ditolak. Silakan login terlebih dahulu.' };
  }

  const id = formData.get('id') as string;
  const judul = formData.get('judul') as string;
  const kontenString = formData.get('konten') as string;
  const imageFile = formData.get('gambar_utama') as File;
  let gambar_url = formData.get('gambar_url_lama') as string;
  const tags = formData.get('tags') as string;
  const isPublishStr = formData.get('kategori') as string;
  const isPublish = isPublishStr === 'true';

  if (!id) {
    return { error: 'ID Artikel tidak ditemukan.' };
  }
  if (!judul || !kontenString) {
    return { error: 'Judul dan Konten tidak boleh kosong.' };
  }

  const slug = slugify(judul, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });

  // Jika ada file gambar baru yang diunggah
  if (imageFile && imageFile.size > 0 && imageFile.name && imageFile.name !== 'undefined') {
    const filePath = `public/artikel/${Date.now()}_${imageFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, imageFile, { cacheControl: '31536000', upsert: false });

    if (uploadError) {
      return { error: `Gagal mengunggah gambar baru: ${uploadError.message}` };
    }
    gambar_url = supabase.storage.from('avatars').getPublicUrl(filePath).data.publicUrl;
  }

  let konten;
  try {
    konten = JSON.parse(kontenString);
  } catch (_e) {
    return { error: 'Format konten tidak valid.' };
  }

  const dataToUpdate = {
    judul,
    slug,
    konten,
    gambar_url,
    tags,
    kategori: isPublish,
    published_at: isPublish ? new Date().toISOString() : null,
  };

  const { error: updateError } = await supabase.from('artikel').update(dataToUpdate).eq('id', id);

  if (updateError) {
    return { error: `Gagal memperbarui artikel: ${updateError.message}` };
  }

  revalidatePath('/admin/dashboard/artikel');
  revalidatePath('/');
  revalidatePath('/artikel');
  revalidatePath(`/artikel/${slug}`);
  revalidatePath('/sitemap.xml');
  if (isPublish) {
    await notifyIndexNow(['/', '/artikel', `/artikel/${slug}`, '/sitemap.xml']);
  }
  redirect('/admin/dashboard/artikel?message=Artikel berhasil diperbarui!');
}

export async function deleteArtikel(id: number, gambar_url: string | null) {
  "use server";

  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error('Akses ditolak. Silakan login terlebih dahulu.');
  }

  // 1. Hapus gambar dari storage jika ada
  if (gambar_url) {
    // Ekstrak path file dari URL
    const filePath = gambar_url.split('/avatars/')[1];
    if (filePath) {
      const { error: storageError } = await supabase.storage.from('avatars').remove([filePath]);
      if (storageError) {
        console.error("Gagal menghapus gambar artikel dari storage:", storageError.message);
        // Anda bisa memilih untuk melempar error di sini jika gambar wajib dihapus
      }
    }
  }

  // 2. Hapus artikel dari database
  const { error: deleteError } = await supabase.from('artikel').delete().eq('id', id);

  if (deleteError) {
    throw new Error(`Gagal menghapus artikel dari database: ${deleteError.message}`);
  }

  revalidatePath('/admin/dashboard/artikel');
  revalidatePath('/');
  revalidatePath('/artikel');
  revalidatePath('/sitemap.xml');
  redirect('/admin/dashboard/artikel?message=Artikel berhasil dihapus!');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  // Redirect ke halaman utama setelah logout
  redirect('/?message=Logout berhasil!');
}

//tambah artikel//

export async function addArtikel(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Akses ditolak. Silakan login terlebih dahulu.' };
  }

  const judul = formData.get('judul') as string;
  const kontenString = formData.get('konten') as string; // Ini adalah string JSON
  const imageFile = formData.get('gambar_utama') as File;
  const tags = formData.get('tags') as string;

  // Validasi dasar
  if (!judul || !kontenString) {
    return { error: 'Judul dan Konten tidak boleh kosong.' };
  }
  if (!imageFile || imageFile.size === 0) {
    return { error: 'Gambar utama wajib diisi.' };
  }

  // 1. Buat slug dari judul
  const slug = slugify(judul, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });

  // 2. Upload gambar utama ke Supabase Storage
  const filePath = `public/artikel/${Date.now()}_${imageFile.name}`;
  const { error: uploadError } = await supabase.storage
    .from('avatars') // Anda bisa membuat bucket baru 'artikel-images' jika mau
    .upload(filePath, imageFile, { cacheControl: '31536000', upsert: false });

  if (uploadError) {
    console.error('Article Image Upload Error:', uploadError);
    return { error: `Gagal mengunggah gambar: ${uploadError.message}` };
  }

  let konten;
  try {
    konten = JSON.parse(kontenString);
  } catch (_e) {
    return { error: 'Format konten tidak valid.' };
  }

  // 3. Dapatkan URL publik dari gambar
  const { data: publicUrlData } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);

  const gambar_url = publicUrlData.publicUrl;

  // 4. Siapkan data untuk dimasukkan ke database
  const dataToInsert = {
    judul,
    slug,
    konten, // Simpan objek JSON, bukan string
    gambar_url,
    published_at: new Date().toISOString(),
    views: 0,
    tags,
  };

  // 5. Masukkan data ke tabel 'artikel'
  const { error: insertError } = await supabase.from('artikel').insert([dataToInsert]);

  if (insertError) {
    console.error('Insert Article Error:', insertError);
    return { error: `Gagal menyimpan artikel: ${insertError.message}` };
  }

  // 6. Jika berhasil
  revalidatePath('/admin/dashboard/artikel');
  revalidatePath('/');
  revalidatePath('/artikel');
  revalidatePath(`/artikel/${slug}`);
  revalidatePath('/sitemap.xml');
  await notifyIndexNow(['/', '/artikel', `/artikel/${slug}`, '/sitemap.xml']);
  redirect('/admin/dashboard/artikel?message=Artikel berhasil ditambahkan!');
}

export async function incrementViews(slug: string) {
  const supabase = createPublicClient();

  // Ambil data view saat ini
  const { data: article } = await supabase
    .from('artikel')
    .select('views')
    .eq('slug', slug)
    .single();

  if (article) {
    const currentViews = Number(article.views) || 0;
    
    // Update data view
    await supabase
      .from('artikel')
      .update({ views: currentViews + 1 })
      .eq('slug', slug);
  }
}