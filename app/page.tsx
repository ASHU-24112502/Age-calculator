"use client"

import { useState } from "react"

type ResultType = {
  success: boolean
  message: string
  category?: string
}

export default function Page() {
  const [personName, setPersonName] = useState("")
  const [d, setD] = useState("")
  const [m, setM] = useState("")
  const [y, setY] = useState("")
  const [result, setResult] = useState<ResultType | null>(null)
  const [loading, setLoading] = useState(false)

  const calculateAge = async () => {
    if (!personName || !d || !m || !y) {
      setResult({
        success: false,
        message: "Please fill all fields"
      })
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const res = await fetch("/api/age", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          personName,
          d,
          m,
          y
        })
      })

      if (!res.ok) {
        throw new Error("API request failed")
      }

      const data: ResultType = await res.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: "Server error"
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-slate-900 flex items-center justify-center text-white px-4">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          Advanced Age Calculator
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={personName}
          onChange={(e) => setPersonName(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-white/20 outline-none"
        />

        <div className="flex gap-3 mb-4">
          <input
            type="number"
            placeholder="DD"
            value={d}
            onChange={(e) => setD(e.target.value)}
            className="w-1/3 p-3 rounded-xl bg-white/10 border border-white/20 outline-none"
          />

          <input
            type="number"
            placeholder="MM"
            value={m}
            onChange={(e) => setM(e.target.value)}
            className="w-1/3 p-3 rounded-xl bg-white/10 border border-white/20 outline-none"
          />

          <input
            type="number"
            placeholder="YYYY"
            value={y}
            onChange={(e) => setY(e.target.value)}
            className="w-1/3 p-3 rounded-xl bg-white/10 border border-white/20 outline-none"
          />
        </div>

        <button
          onClick={calculateAge}
          disabled={loading}
          className="w-full p-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 font-semibold disabled:opacity-50"
        >
          {loading ? "Calculating..." : "Calculate Age"}
        </button>

        {result && (
          <div
            className={`mt-6 p-4 rounded-xl ${
              result.success
                ? "bg-green-500/10 border border-green-400/20"
                : "bg-red-500/10 border border-red-400/20"
            }`}
          >
            <p>{result.message}</p>

            {result.success && result.category && (
              <div className="mt-3">
                <p>Category: {result.category}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}