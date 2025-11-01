'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Drivers() {
  const [user, setUser] = useState<any>(null)
  const [drivers, setDrivers] = useState<any[]>([])
  const [name, setName] = useState('')
  const [license, setLicense] = useState('')
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData || JSON.parse(userData).role !== 'admin') {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    const fetchDrivers = async () => {
      try {
        const res = await fetch('/api/drivers')
        const data = await res.json()
        setDrivers(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchDrivers()
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await fetch('/api/drivers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, license }),
    })

    if (res.ok) {
      alert('Supir berhasil ditambahkan')
      setName('')
      setLicense('')
      // Refresh
      const res2 = await fetch('/api/drivers')
      const data = await res2.json()
      setDrivers(data)
    } else {
      alert('Gagal menambahkan supir')
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Data Supir</h1>
      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <h2 className="text-lg font-bold mb-3">Tambah Supir Baru</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label>Nama Supir</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label>No. SIM</label>
            <input
              type="text"
              value={license}
              onChange={(e) => setLicense(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
              Tambah Supir
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-lg font-bold mb-3">Daftar Supir</h2>
        <table className="min-w-full border">
          <thead>
            <tr>
              <th className="border px-4 py-2">Nama</th>
              <th className="border px-4 py-2">SIM</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((d) => (
              <tr key={d.id}>
                <td className="border px-4 py-2">{d.name}</td>
                <td className="border px-4 py-2">{d.license}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}