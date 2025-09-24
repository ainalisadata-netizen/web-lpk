import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">LPK Kabayan</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/profil" className="text-gray-600 hover:text-indigo-600">
                Profil
              </Link>
              <Link href="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Selamat Datang di LPK Kabayan
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Platform pengembangan diri dan sertifikasi profesional
          </p>
          <div className="space-x-4">
            <Link href="/login" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
              Mulai Sekarang
            </Link>
            <Link href="/profil" className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50">
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}