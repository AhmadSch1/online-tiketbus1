import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const drivers = await prisma.driver.findMany()
  return NextResponse.json(drivers)
}

export async function POST(request: Request) {
  const { name, license } = await request.json()

  if (!name || !license) {
    return NextResponse.json({ error: 'Name dan license diperlukan' }, { status: 400 })
  }

  const driver = await prisma.driver.create({
    data: {
      name,
      license,
    },
  })

  return NextResponse.json(driver)
}
