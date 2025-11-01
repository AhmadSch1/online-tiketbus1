import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const schedules = await prisma.schedule.findMany({
    where: {
      departureTime: { gt: new Date() }, // Jadwal yang belum lewat
    },
  })
  return NextResponse.json(schedules)
}

export async function POST(request: Request) {
  const { departureCity, arrivalCity, departureTime, totalSeats } = await request.json()

  const schedule = await prisma.schedule.create({
    data: {
      departureCity,
      arrivalCity,
      departureTime,
      totalSeats,
      availableSeats: totalSeats,
    },
  })

  return NextResponse.json(schedule)
}
