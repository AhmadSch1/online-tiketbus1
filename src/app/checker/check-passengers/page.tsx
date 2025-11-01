'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { UserCheck, MapPin, Clock, CheckCircle } from 'lucide-react'

export default function CheckPassengers() {
  const [user, setUser] = useState<any>(null)
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData || JSON.parse(userData).role !== 'checker') {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    const fetchPendingTickets = async () => {
      try {
        const res = await fetch('/api/tickets/confirmed')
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

  const handleCheckIn = async (ticketId: string) => {
    const res = await fetch(`/api/tickets/${ticketId}/check-in`, {
      method: 'PUT',
    })

    if (res.ok) {
      alert('Penumpang di-check in')
      setTickets(prev => prev.filter(t => t.id !== ticketId))
    } else {
      alert('Gagal check in')
    }
  }

  if (loading) return <p className="text-center">Loading...</p>

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Pengecekan Penumpang</h1>
      {tickets.length === 0 ? (
        <div className="text-center py-12">
          <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Tidak ada penumpang untuk diperiksa.</p>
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
                <button
                  onClick={() => handleCheckIn(t.id)}
                  className="flex items-center space-x-1 bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Check In</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}