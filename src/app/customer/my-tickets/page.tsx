'use client'
import * as React from 'react';
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Ticket, Clock, MapPin, Upload, CheckCircle } from 'lucide-react'

export default function MyTickets() {
  const [user, setUser] = useState<any>(null)
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const fetchTickets = useCallback(async () => {
    if (!user) return

    try {
      // Gunakan POST request ke endpoint baru
      const res = await fetch(`/api/tickets/my`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      })

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Gagal mengambil tiket');
      }

      const data = await res.json()
      setTickets(data)
    } catch (err: any) {
      console.error(err)
      alert('Gagal mengambil tiket: ' + err.message)
      // Redirect ke login jika error auth
      if (err.message.includes('User tidak ditemukan')) {
        localStorage.removeItem('user')
        router.push('/login')
      }
    } finally {
      setLoading(false)
    }
  }, [user, router])

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  // Panggil fetch hanya setelah user sudah pasti ada
  useEffect(() => {
    if (user) {
      fetchTickets()
    }
  }, [user, fetchTickets])

  if (loading) return <p className="text-center">Loading...</p>

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tiket Saya</h1>
      {tickets.length === 0 ? (
        <div className="text-center py-12">
          <Ticket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Belum ada tiket.</p>
          <button
            onClick={() => router.push('/customer/book-ticket')}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Pesan Tiket
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tickets.map((t) => (
            <div key={t.id} className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">{t.schedule.departureCity} → {t.schedule.arrivalCity}</span>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-5 w-5 text-gray-500" />
                    <span>{new Date(t.schedule.departureTime).toLocaleString()}</span>
                  </div>
                  <div className="text-lg font-bold">Kursi: {t.seatNumber}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  t.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  t.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {t.status}
                </div>
              </div>
              <div className="mt-4 flex space-x-2">
                {t.status === 'pending' && (
                  <button
                    onClick={() => router.push(`/customer/upload-payment/${t.id}`)}
                    className="flex items-center space-x-1 bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Bukti Bayar</span>
                  </button>
                )}
                {t.status === 'confirmed' && (
                  <button className="flex items-center space-x-1 bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span>Cetak Invoice</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}