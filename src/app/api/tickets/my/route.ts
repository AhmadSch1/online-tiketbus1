import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const { userId } = await request.json()

  // Validasi userId
  if (!userId || typeof userId !== 'string' || userId.length < 10) {
    console.error('userId tidak valid:', userId);
    return NextResponse.json({ error: 'userId tidak valid' }, { status: 400 });
  }

  try {
    // Cek apakah user benar-benar ada di database
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      console.error('User tidak ditemukan di database:', userId);
      return NextResponse.json({ error: 'User tidak ditemukan' }, { status: 404 })
    }

    console.log('Mengambil tiket untuk user:', userId);

    // Ambil tiket milik user ini
    const tickets = await prisma.ticket.findMany({
      where: { userId },
      include: { schedule: true },
    })

    console.log('Jumlah tiket ditemukan:', tickets.length);

    return NextResponse.json(tickets)
  } catch (err) {
    console.error('Gagal mengambil tiket:', err);
    return NextResponse.json({ error: 'Gagal mengambil tiket' }, { status: 500 })
  }
}