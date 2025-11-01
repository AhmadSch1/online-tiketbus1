'use client'
import * as React from 'react';
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, FileImage, CheckCircle } from 'lucide-react'

export default function UploadPayment({ params }: { params: Promise<{ ticketId: string }> }) {
  const { ticketId } = React.use(params);
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0]
      setFile(f)
      setPreview(URL.createObjectURL(f))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return

    setLoading(true)

    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch(`/api/payments/upload/${ticketId}`, {
      method: 'POST',
      body: formData,
    })

    if (res.ok) {
      alert('Bukti pembayaran berhasil diupload')
      router.push('/customer/my-tickets')
    } else {
      alert('Gagal mengupload bukti pembayaran')
    }

    setLoading(false)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Upload Bukti Pembayaran</h1>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Pilih Gambar Bukti Transfer</label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                ) : (
                  <>
                    <Upload className="h-10 w-10 text-gray-400" />
                    <p className="text-gray-500 mt-2">Klik untuk upload atau drag & drop</p>
                    <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" required />
              </label>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg flex items-center justify-center space-x-2 ${
              loading ? 'bg-gray-300 text-gray-500' : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {loading ? 'Mengupload...' : 'Upload Bukti Bayar'}
          </button>
        </form>
      </div>
    </div>
  )
}