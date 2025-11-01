import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const { userId, scheduleId, seatNumber } = await request.json()

  const existingTicket = await prisma.ticket.findFirst({
    where: {
      scheduleId,
      seatNumber,
      status: { in: ['pending', 'confirmed'] },
    },
  })

  if (existingTicket) {
    return NextResponse.json({ error: 'Kursi ini sudah dipesan' }, { status: 400 })
  }

  const schedule = await prisma.schedule.findUnique({
    where: { id: scheduleId },
  })

  if (!schedule || schedule.availableSeats <= 0) {
    return NextResponse.json({ error: 'Kursi tidak tersedia' }, { status: 400 })
  }

  const ticket = await prisma.ticket.create({
    data: {
      userId,
      scheduleId,
      seatNumber,
      status: 'pending',
    },
  })

  await prisma.schedule.update({
    where: { id: scheduleId },
    data: { availableSeats: { decrement: 1 } },
  })

  const ticketWithSchedule = await prisma.ticket.findUnique({
    where: { id: ticket.id },
    include: { schedule: true },
  })

  return NextResponse.json(ticketWithSchedule)
}
