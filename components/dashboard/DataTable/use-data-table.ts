"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

export function useDataTable() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }

    router.push(`${pathname}?${params.toString()}`)
  }

  return {
    searchParams,
    updateParams,
  }
}