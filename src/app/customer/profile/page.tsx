'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { User, Phone, MapPin, Save, ArrowLeft } from 'lucide-react'

export default function Profile() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState({ phone: '', address: '' })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    const fetchProfile = async () => {
      try {
        const res = await fetch(`/api/profile/${user.id}`)
        if (res.ok) {
          const data = await res.json()
          setProfile(data)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await fetch(`/api/profile/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    })

    if (res.ok) {
      alert('Profil berhasil diperbarui')
    } else {
      alert('Gagal memperbarui profil')
    }
  }

  if (loading) return <p className="text-center">Loading...</p>

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => router.back()}
          className="mr-4 text-blue-500 hover:text-blue-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Profil Saya</h1>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Nama</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={user.name}
                disabled
                className="w-full p-3 pl-10 border rounded-lg bg-gray-100"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full p-3 pl-10 border rounded-lg bg-gray-100"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">No. Telepon</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Alamat</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <textarea
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[100px]"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 flex items-center justify-center space-x-2"
          >
            <Save className="h-5 w-5" />
            <span>Simpan</span>
          </button>
        </form>
      </div>
    </div>
  )
}