import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: { userId: string } }
) {
  try {
    let profile = await prisma.profile.findUnique({
      where: { userId: params.userId },
    })

    if (!profile) {
      profile = await prisma.profile.create({
        data: { userId: params.userId },
      })
    }

    return NextResponse.json(profile)
  } catch (err) {
    return NextResponse.json({ error: 'Gagal mengambil profil' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { userId: string } }
) {
  const { phone, address } = await request.json()

  try {
    const profile = await prisma.profile.upsert({
      where: { userId: params.userId },
      update: { phone, address },
      create: { userId: params.userId, phone, address },
    })

    return NextResponse.json(profile)
  } catch (err) {
    return NextResponse.json({ error: 'Gagal memperbarui profil' }, { status: 500 })
  }
}
