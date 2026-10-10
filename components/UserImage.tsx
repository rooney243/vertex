import React from 'react'
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from './ui/avatar'


interface userImageType{
  user:{
    image:string | null
    name:string
  }
  isOnline:boolean
}
const UserImage = ({user,isOnline}:userImageType) => {


  return (
    <Avatar className="h-8 w-8 cursor-pointer">
      <AvatarImage
        src={user?.image ?? ''}
        alt="User"
      />

      <AvatarFallback>
        {user?.name?.charAt(0).toUpperCase()}
      </AvatarFallback>
      {isOnline&&<AvatarBadge className="bg-green-600 dark:bg-green-800" />}
    </Avatar>

  )
}

export default UserImage