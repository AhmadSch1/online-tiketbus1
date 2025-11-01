'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Car, Calendar, Users, Save, MapPin } from 'lucide-react'

export default function PrintWaybill() {
  const [user, setUser] = useState<any>(null)
  const [schedules, setSchedules] = useState<any[]>([])
  const [drivers, setDrivers] = useState<any[]>([])
  const [selectedSchedule, setSelectedSchedule] = useState('')
  const [driverId, setDriverId] = useState('')
  const [vehicleId, setVehicleId] = useState('')
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData || JSON.parse(userData).role !== 'admin') {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    const fetchData = async () => {
      try {
        const [sRes, dRes] = await Promise.all([
          fetch('/api/schedules'),
          fetch('/api/drivers'),
        ])
        const schedulesData = await sRes.json()
        const driversData = await dRes.json()

        setSchedules(schedulesData)
        setDrivers(driversData) 
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [router])

  const handlePrint = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await fetch('/api/trips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scheduleId: selectedSchedule,
        driverId,
        vehicleId,
      }),
    })

    if (res.ok) {
      alert('Surat jalan berhasil dibuat')
      router.push('/admin/dashboard')
    } else {
      alert('Gagal membuat surat jalan')
    }
  }

  if (loading) return <p className="text-center">Loading...</p>

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Cetak Surat Jalan</h1>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <form onSubmit={handlePrint}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Pilih Jadwal</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={selectedSchedule}
                onChange={(e) => setSelectedSchedule(e.target.value)}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="">Pilih Jadwal</option>
                {schedules.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.departureCity} → {s.arrivalCity} ({new Date(s.departureTime).toLocaleString()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Nama Supir</label>
            <div className="relative">
              <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={driverId}
                onChange={(e) => setDriverId(e.target.value)}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="">Pilih Supir</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.license})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">ID Kendaraan</label>
            <div className="relative">
              <Car className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 flex items-center justify-center space-x-2"
          >
            <Save className="h-5 w-5" />
            <span>Cetak Surat Jalan</span>
          </button>
        </form>
      </div>
    </div>
  )
}