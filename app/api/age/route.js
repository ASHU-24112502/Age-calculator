import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { personName, d, m, y } = await req.json()

    const day = Number(d)
    const month = Number(m)
    const year = Number(y)

    if (
      !personName ||
      !day ||
      !month ||
      !year ||
      day < 1 ||
      day > 31 ||
      month < 1 ||
      month > 12
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid input"
        },
        { status: 400 }
      )
    }

    const birthDate = new Date(year, month - 1, day)
    const today = new Date()

    let age = today.getFullYear() - birthDate.getFullYear()

    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (
      monthDiff < 0 ||
      (monthDiff === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--
    }

    let category = "Adult"

    if (age < 13) {
      category = "Child"
    } else if (age < 20) {
      category = "Teenager"
    }

    return NextResponse.json({
      success: true,
      message: `${personName}, your age is ${age} years.`,
      category
    })
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Server error"
      },
      { status: 500 }
    )
  }
}