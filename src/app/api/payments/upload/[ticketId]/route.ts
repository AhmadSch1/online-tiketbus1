import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import fs from 'fs'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ ticketId: string }> }
) {
  const { ticketId } = await params

  console.log('API Route: Menerima ticketId:', ticketId)

  if (!ticketId || typeof ticketId !== 'string' || ticketId.length < 10) {
    console.error('ticketId tidak valid:', ticketId)
    return NextResponse.json({ error: 'ticketId tidak valid' }, { status: 400 })
  }

  const formData = await request.formData()
  const file = formData.get('file') as File

  if (!file) {
    console.log('API Route: File tidak ditemukan')
    return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 400 })
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const filename = `${Date.now()}-${file.name}`
  const uploadDir = path.join(process.cwd(), 'public', 'uploads')
  const filepath = path.join(uploadDir, filename)

  try {
    await mkdir(uploadDir, { recursive: true })
  } catch (err) {
    console.error('Gagal membuat folder uploads:', err)
    return NextResponse.json({ error: 'Gagal membuat folder uploads' }, { status: 500 })
  }

  try {
    await writeFile(filepath, buffer)
    console.log('File berhasil disimpan:', filepath)
  } catch (err) {
    console.error('Gagal menyimpan file:', err)
    return NextResponse.json({ error: 'Gagal menyimpan file' }, { status: 500 })
  }

  try {
    console.log('Mencari tiket di database...')
    const existingTicket = await prisma.ticket.findUnique({
      where: { id: ticketId },
    })

    if (!existingTicket) {
      console.error('Tiket tidak ditemukan di database:', ticketId)
      fs.unlinkSync(filepath)
      return NextResponse.json({ error: 'Tiket tidak ditemukan' }, { status: 404 })
    }

    console.log('Tiket ditemukan, memperbarui...')

    const updatedTicket = await prisma.ticket.update({
      where: { id: ticketId },
      data: { paymentProof: `/uploads/${filename}` },
    })

    console.log('Tiket berhasil diperbarui:', updatedTicket.id)
  } catch (err) {
    console.error('Gagal update tiket:', err)
    try {
      fs.unlinkSync(filepath)
    } catch (delErr) {
      console.error('Gagal hapus file setelah error update:', delErr)
    }
    return NextResponse.json({ error: 'Gagal memperbarui data tiket' }, { status: 500 })
  }

  return NextResponse.json({ message: 'Upload berhasil' })
}
