import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ ticketId: string }> }
) {
  const { ticketId } = await params

  console.log('API Confirm: Menerima ticketId:', ticketId)

  // Validasi ticketId
  if (!ticketId || typeof ticketId !== 'string' || ticketId.length < 10) {
    console.error('ticketId tidak valid:', ticketId)
    return NextResponse.json({ error: 'ticketId tidak valid' }, { status: 400 })
  }

  try {
    console.log('Mencari tiket di database...')
    const existingTicket = await prisma.ticket.findUnique({
      where: { id: ticketId },
    })

    if (!existingTicket) {
      console.error('Tiket tidak ditemukan di database:', ticketId)
      return NextResponse.json({ error: 'Tiket tidak ditemukan' }, { status: 404 })
    }

    console.log('Tiket ditemukan, memperbarui status menjadi confirmed...')

    const updatedTicket = await prisma.ticket.update({
      where: { id: ticketId },
      data: { status: 'confirmed' },
    })

    console.log('Tiket berhasil diperbarui:', updatedTicket.id)
  } catch (err) {
    console.error('Gagal update tiket:', err)
    return NextResponse.json({ error: 'Gagal memperbarui status tiket' }, { status: 500 })
  }

  return NextResponse.json({ message: 'Konfirmasi berhasil' })
}
