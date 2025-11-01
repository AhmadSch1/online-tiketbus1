'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CreditCard, User, MapPin, Clock, CheckCircle, XCircle } from 'lucide-react'

export default function ConfirmPayments() {
  const [user, setUser] = useState<any>(null)
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData || JSON.parse(userData).role !== 'admin') {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    const fetchPendingTickets = async () => {
      try {
        const res = await fetch('/api/tickets/pending')
        const data = await res.json()
        setTickets(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchPendingTickets()
  }, [router])

  const handleConfirm = async (ticketId: string) => {
    const res = await fetch(`/api/tickets/${ticketId}/confirm`, {
      method: 'PUT',
    })

    if (res.ok) {
      alert('Pembayaran dikonfirmasi')
      setTickets(prev => prev.filter(t => t.id !== ticketId))
    } else {
      alert('Gagal mengkonfirmasi')
    }
  }

  if (loading) return <p className="text-center">Loading...</p>

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Konfirmasi Pembayaran</h1>
      {tickets.length === 0 ? (
        <div className="text-center py-12">
          <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Tidak ada pembayaran menunggu konfirmasi.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tickets.map((t) => (
            <div key={t.id} className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium text-lg">{t.user.name}</div>
                  <div className="flex items-center space-x-2 mt-2">
                    <MapPin className="h-5 w-5 text-blue-500" />
                    <span>{t.schedule.departureCity} → {t.schedule.arrivalCity}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <Clock className="h-5 w-5 text-gray-500" />
                    <span>{new Date(t.schedule.departureTime).toLocaleString()}</span>
                  </div>
                  <div className="text-lg font-bold mt-2">Kursi: {t.seatNumber}</div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleConfirm(t.id)}
                    className="flex items-center space-x-1 bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Konfirmasi</span>
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-gray-700 mb-2">Bukti Bayar</label>
                {t.paymentProof ? (
                  <a href={t.paymentProof} target="_blank" rel="noopener noreferrer">
                    <img src={t.paymentProof} alt="Bukti Bayar" className="w-full max-w-xs h-auto object-contain border rounded" />
                  </a>
                ) : (
                  <p className="text-gray-500">Belum diupload</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}