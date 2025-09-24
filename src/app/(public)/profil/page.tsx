export default function Profil() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">LPK Kabayan</h1>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Profil LPK Kabayan</h1>
          <div className="space-y-4 text-gray-700">
            <p>
              LPK Kabayan adalah lembaga pelatihan kerja yang berkomitmen untuk meningkatkan 
              kualitas sumber daya manusia melalui berbagai program pelatihan dan sertifikasi.
            </p>
            <p>
              Kami menyediakan berbagai program pelatihan yang disesuaikan dengan kebutuhan 
              industri terkini dan dilengkapi dengan sertifikasi resmi.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}