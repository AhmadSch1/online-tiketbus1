'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { UserCheck, Users, ArrowRight } from 'lucide-react'

export default function CheckerDashboard() {
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData || JSON.parse(userData).role !== 'checker') {
      router.push('/login')
    }
  }, [router])

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Checker Dashboard</h1>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Pengecekan Penumpang</h2>
            <p className="text-gray-600 mt-2">Verifikasi tiket penumpang yang datang.</p>
          </div>
          <button
            onClick={() => router.push('/checker/check-passengers')}
            className="mt-4 md:mt-0 flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            <span>Cek Penumpang</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}