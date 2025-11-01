import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  const { name, email, password, role } = await request.json()

  if (role !== 'admin' && role !== 'checker') {
    return NextResponse.json({ error: 'Role tidak valid' }, { status: 400 })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    })

    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json(userWithoutPassword, { status: 201 })
  } catch (err: any) {
    if (err.code === 'P2002') {
      return NextResponse.json({ error: 'Email sudah terdaftar' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Gagal membuat user' }, { status: 500 })
  }
}