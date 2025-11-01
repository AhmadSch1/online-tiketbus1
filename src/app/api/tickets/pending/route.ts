import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const tickets = await prisma.ticket.findMany({
    where: { status: 'pending', paymentProof: { not: null } },
    include: {
      user: true,
      schedule: true,
    },
  })

  return NextResponse.json(tickets)
}