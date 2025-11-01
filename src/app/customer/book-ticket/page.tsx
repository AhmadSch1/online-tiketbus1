'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Bus, Clock, MapPin, User, CheckCircle } from 'lucide-react'

export default function BookTicket() {
  const [user, setUser] = useState<any>(null)
  const [schedules, setSchedules] = useState<any[]>([])
  const [selectedSchedule, setSelectedSchedule] = useState('')
  const [seats, setSeats] = useState<string[]>([])
  const [selectedSeat, setSelectedSeat] = useState('')
  const [loading, setLoading] = useState(true)
  const [bookedSeats, setBookedSeats] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    const fetchSchedules = async () => {
      try {
        const res = await fetch('/api/schedules')
        const data = await res.json()
        setSchedules(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchSchedules()
  }, [router])

  // Fetch booked seats ketika schedule dipilih
  useEffect(() => {
    if (selectedSchedule) {
      const fetchBookedSeats = async () => {
        try {
          const res = await fetch(`/api/tickets/schedule/${selectedSchedule}`)
          if (res.ok) {
            const tickets = await res.json()
            const booked = tickets.map((t: any) => t.seatNumber)
            setBookedSeats(booked)
          } else {
            setBookedSeats([])
          }
        } catch (err) {
          console.error(err)
          setBookedSeats([])
        }
      }
      fetchBookedSeats()
    } else {
      setBookedSeats([])
    }
  }, [selectedSchedule])

  const handleScheduleSelect = (id: string) => {
    setSelectedSchedule(id)
    // Contoh kursi, bisa kamu ambil dari jadwal jika dinamis
    // Misalnya dari totalSeats, tapi untuk sekarang kita buat statis
    setSeats(['A1', 'A2', 'A3', 'B1', 'B2', 'B3'])
  }

  const handleBookTicket = async () => {
    if (!selectedSchedule || !selectedSeat) {
      alert('Pilih jadwal dan kursi terlebih dahulu')
      return
    }

    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user.id,
        scheduleId: selectedSchedule,
        seatNumber: selectedSeat,
      }),
    })

    if (res.ok) {
      alert('Tiket berhasil dipesan')
      router.push('/customer/my-tickets')
    } else {
      const data = await res.json()
      alert(data.error || 'Gagal memesan tiket')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Pesan Tiket</h1>
      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <User className="h-5 w-5 text-blue-500" />
          <span className="font-medium">Hi, {user?.name}</span>
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Pilih Jadwal</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {schedules.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => handleScheduleSelect(s.id)}
                    className={`p-4 border rounded-lg cursor-pointer ${
                      selectedSchedule === s.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      <span>{s.departureCity} → {s.arrivalCity}</span>
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      <Clock className="h-5 w-5 text-gray-500" />
                      <span>{new Date(s.departureTime).toLocaleString()}</span>
                    </div>
                    {/* Tampilkan info kursi habis */}
                    {s.availableSeats === 0 ? (
                      <div className="mt-2 text-red-500 font-bold"> kursi Habis</div>
                    ) : (
                      <div className="mt-2 text-green-500">Tersedia: {s.availableSeats} kursi</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {seats.length > 0 && selectedSchedule && (
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Pilih Kursi</label>
                <div className="grid grid-cols-4 gap-2">
                  {seats.map((seat) => (
                    <button
                      key={seat}
                      onClick={() => !bookedSeats.includes(seat) && setSelectedSeat(seat)}
                      disabled={bookedSeats.includes(seat)}
                      className={`p-3 border rounded-lg flex items-center justify-center ${
                        selectedSeat === seat
                          ? 'bg-green-500 text-white'
                          : bookedSeats.includes(seat)
                          ? 'bg-red-100 text-red-500 cursor-not-allowed line-through'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {seat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleBookTicket}
              disabled={!selectedSchedule || !selectedSeat}
              className={`w-full py-3 rounded-lg flex items-center justify-center space-x-2 ${
                selectedSchedule && selectedSeat
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <CheckCircle className="h-5 w-5" />
              <span>Pesan Tiket</span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}