import Link from 'next/link'
import { Ticket, User, Users, Car } from 'lucide-react'
import { useRouter } from 'next/router'


export default function Home() {

  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Sistem Pemesanan Tiket Bus</h1>
          <p className="text-lg text-gray-600 mb-8">
            Solusi terintegrasi untuk pemesanan, konfirmasi, dan manajemen penumpang.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <Ticket className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Customer</h3>
              <p className="text-gray-600">Pesan tiket, upload bukti bayar, cek status.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <Users className="h-10 w-10 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Admin</h3>
              <p className="text-gray-600">Atur jadwal, konfirmasi pembayaran, cetak surat jalan.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <Car className="h-10 w-10 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Checker</h3>
              <p className="text-gray-600">Verifikasi penumpang berdasarkan tiket.</p>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <Link href="/login">
              <button className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition">
                <User className="h-5 w-5" />
                <span>Login</span>
              </button>
            </Link>
            <Link href="/register">
              <button className="flex items-center space-x-2 bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600 transition">
                <User className="h-5 w-5" />
                <span>Register</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}