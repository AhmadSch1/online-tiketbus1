import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const { scheduleId, driverId, vehicleId } = await request.json()

  const tickets = await prisma.ticket.findMany({
    where: {
      scheduleId,
      status: 'confirmed',
    },
  })

  const ticketIds = tickets.map(t => t.id)


  const trip = await prisma.trip.create({
    data: {
      scheduleId,
      driverId,
      vehicleId,
      ticketIds,
    },
  })

  await prisma.schedule.update({
    where: { id: scheduleId },
    data: { availableSeats: 0 },
  })

  return NextResponse.json(trip)
}
