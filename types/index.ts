export interface User {
  id_user: number
  photo?: string
  nama: string
  email: string
  nomor_whatsapp: string
  kecamatan: string
  kelurahan: string
  rt: string
  rw: string
  jenis_kelamin: 'Laki-laki' | 'Perempuan'
  pendidikan_terakhir: string
  role: 'user' | 'admin'
  created_at: string
}

export interface PerkembanganDiri {
  id_progress: number
  id_user: number
  kegiatan_pelatihan: string
  tanggal_pelatihan: string
  tahun_pelatihan: string
  testimoni_pelatihan: string
  update_hasil: string
  created_at: string
}

export interface SertifikatUser {
  id_sertifikat: number
  id_user: number
  nomor: string
  tanggal_sertifikat: string
  tahun_sertifikat: string
  file_sertifikat?: string
  created_at: string
}

export interface LayoutSertifikat {
  id_layout: number
  file_template: string
  created_at: string
}

export interface Admin {
  id_admin: number
  email: string
  password_hash: string
  created_at: string
}