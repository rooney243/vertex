import { getSession } from '@/actions/session/get-session'
import React from 'react'

const Welcome = async() => {
const session=await getSession()

  return (
    <div>
      <h1 className="text-2xl font-semibold">
        Welcome back, {session?.user?.name} ! 👋
      </h1>

      <p className="mt-1 text-muted-foreground">
        Keep learning and continue making progress.
      </p>
    </div>
  )
}

export default Welcome