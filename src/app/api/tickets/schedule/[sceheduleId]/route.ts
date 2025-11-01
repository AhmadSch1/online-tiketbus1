import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ scheduleId: string }> }
) {
  const { scheduleId } = await params;

  console.log('API Route: Menerima scheduleId:', scheduleId); 

  // Validasi scheduleId
  if (!scheduleId || typeof scheduleId !== 'string' || scheduleId.length < 10) {
    console.error('scheduleId tidak valid:', scheduleId);
    return NextResponse.json({ error: 'scheduleId tidak valid' }, { status: 400 });
  }

  try {
    // Ambil semua tiket untuk jadwal ini (yg statusnya pending/confirmed)
    const tickets = await prisma.ticket.findMany({
      where: {
        scheduleId,
        status: { in: ['pending', 'confirmed'] }, // <-- Ini penting
      },
      select: { seatNumber: true }, // <-- Ambil hanya seatNumber
    })

    console.log('Tiket ditemukan untuk jadwal:', tickets.length);

    return NextResponse.json(tickets)
  } catch (err) {
    console.error('Gagal mengambil tiket:', err);
    return NextResponse.json({ error: 'Gagal mengambil tiket' }, { status: 500 })
  }
}