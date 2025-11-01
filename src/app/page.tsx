'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Ticket, User, Users, Car, Bus, ClipboardList, FileText, LogOut, CarFrontIcon } from 'lucide-react'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>
  }

  if (user) {
    if (user.role === 'customer') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Halo, {user.name}!</h1>
              <p className="text-lg text-gray-600 mb-8">Apa yang ingin kamu lakukan hari ini?</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => router.push('/customer/book-ticket')}
                  className="bg-blue-500 text-white p-6 rounded-xl shadow-md hover:bg-blue-600 transition flex flex-col items-center"
                >
                  <Ticket className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Pesan Tiket</span>
                </button>
                <button
                  onClick={() => router.push('/customer/my-tickets')}
                  className="bg-green-500 text-white p-6 rounded-xl shadow-md hover:bg-green-600 transition flex flex-col items-center"
                >
                  <Ticket className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Lihat Tiket Saya</span>
                </button>
                <button
                  onClick={() => router.push('/customer/profile')}
                  className="bg-indigo-500 text-white p-6 rounded-xl shadow-md hover:bg-indigo-600 transition flex flex-col items-center"
                >
                  <User className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Profil Saya</span>
                </button>
              </div>

              <button
                onClick={() => {
                  localStorage.removeItem('user')
                  router.push('/')
                }}
                className="mt-8 flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (user.role === 'admin') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Halo, Admin {user.name}!</h1>
              <p className="text-lg text-gray-600 mb-8">Apa yang ingin kamu kelola hari ini?</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <button
                  onClick={() => router.push('/admin/drivers')}
                  className="bg-blue-500 text-white p-6 rounded-xl shadow-md hover:bg-blue-600 transition flex flex-col items-center"
                >
                  <CarFrontIcon className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Daftarkan supir</span>
                </button>
                <button
                  onClick={() => router.push('/admin/schedules')}
                  className="bg-indigo-500 text-white p-6 rounded-xl shadow-md hover:bg-indigo-600 transition flex flex-col items-center"
                >
                  <Bus className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Master Jadwal</span>
                </button>
                <button
                  onClick={() => router.push('/admin/confirm-payment')}
                  className="bg-yellow-500 text-white p-6 rounded-xl shadow-md hover:bg-yellow-600 transition flex flex-col items-center"
                >
                  <Ticket className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Konfirmasi Pembayaran</span>
                </button>
                <button
                  onClick={() => router.push('/admin/print-waybill')}
                  className="bg-purple-500 text-white p-6 rounded-xl shadow-md hover:bg-purple-600 transition flex flex-col items-center"
                >
                  <Car className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Cetak Surat Jalan</span>
                </button>
                <button
                  onClick={() => router.push('/admin/reports')}
                  className="bg-red-500 text-white p-6 rounded-xl shadow-md hover:bg-red-600 transition flex flex-col items-center"
                >
                  <FileText className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Laporan Tiket</span>
                </button>
                <button
                  onClick={() => router.push('/admin/register-user')}
                  className="bg-teal-500 text-white p-6 rounded-xl shadow-md hover:bg-teal-600 transition flex flex-col items-center"
                >
                  <Users className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Register User</span>
                </button>
              </div>

              <button
                onClick={() => {
                  localStorage.removeItem('user')
                  router.push('/')
                }}
                className="mt-8 flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (user.role === 'checker') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Halo, Checker {user.name}!</h1>
              <p className="text-lg text-gray-600 mb-8">Apa yang ingin kamu periksa hari ini?</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => router.push('/checker/dashboard')}
                  className="bg-blue-500 text-white p-6 rounded-xl shadow-md hover:bg-blue-600 transition flex flex-col items-center"
                >
                  <ClipboardList className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Dashboard</span>
                </button>
                <button
                  onClick={() => router.push('/checker/check-passengers')}
                  className="bg-green-500 text-white p-6 rounded-xl shadow-md hover:bg-green-600 transition flex flex-col items-center"
                >
                  <Users className="h-10 w-10 mb-3" />
                  <span className="font-semibold">Pengecekan Penumpang</span>
                </button>
              </div>

              <button
                onClick={() => {
                  localStorage.removeItem('user')
                  router.push('/')
                }}
                className="mt-8 flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Sistem Pemesanan Tiket Bus</h1>
          <p className="text-lg text-gray-600 mb-8">
            Solusi terintegrasi untuk pemesanan, konfirmasi, dan manajemen penumpang.
          </p>

          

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