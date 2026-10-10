'use client'
import { editProfile } from '@/actions/profile/edit-profile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {  Pencil } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'


interface userType{
  id:string 
  name:string
  email:string
  image?:string | null
  role:string 
}
const UserIdentity = ({user}:{user:userType}) => {


    const [name, setName] = useState(user.name)
    const [isEditingName, setIsEditingName] = useState(false)
    const [MouseEnter, setMouseEnter] = useState(false)

const HandleSubmitImage=async(file: File | undefined)=>{
    if (!file) return

    await editProfile({userData:{userId:user.id,image:file}})
     setMouseEnter(false)
}

const HandleSubmitName=async()=>{
    
  await editProfile({userData:{userId:user.id,name}})
     setIsEditingName(false)
}

  return (
    <div className="flex items-center gap-4 base-1/2">
            <div className="group relative flex h-48 w-48 cursor-pointer items-center justify-center overflow-hidden rounded-full border-4 border-background bg-muted shadow-md ring-1 ring-border/60 transition-transform duration-200 hover:scale-[1.02]" 
            onMouseEnter={()=>{setMouseEnter(true)}} 
            onMouseLeave={()=>{setMouseEnter(false)}}>

            {MouseEnter &&            
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-end bg-linear-to-t from-black/75 via-black/35 to-transparent px-3 pb-4 text-white">
  <input 
    type="file" 
    id="picture" 
    className="hidden" 
    accept='.jpg .png .svg .jpeg'
    onChange={(e) => {
    HandleSubmitImage(e.target.files?.[0]);
    }} 
  />

  <label 
    htmlFor="picture" 
    className="text-xs font-medium tracking-wide cursor-pointer hover:underline"
                
  >
    Edit Photo
  </label>
</div>
            }
       



    {user.image ? (
            <Image
                src={user.image}
                alt={`${user.name} profile`}
                fill
                className="absolute z-20 object-cover"
            />
            ) : (
            <span className="absolute z-20 text-2xl font-semibold text-muted-foreground">{user.name[0] || 'U'}</span>
            )}

            
       
      </div>

      <div className="space-y-2">
        {isEditingName ? 
        (<div className="flex items-center gap-2">
    <Input 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
      className="h-8 w-/[200px]" 
    />
    <Button size="sm" onClick={HandleSubmitName}>save</Button>
    {/* <Button variant="ghost" size="sm" onClick={() => setIsEditingName(false)}>cancel</Button> */}
  </div>)        
        :
(<div className="flex flex-wrap items-center gap-2">
          <p className="text-3xl font-semibold text-foreground">{user.name}</p>
          <Button
            type="button"
            variant="ghost"
            className="hover:bg-slate-100  rounded-full cursor-pointer"
            onClick={() => {
                    setIsEditingName(true)
            }}
            >
                      <Pencil className="w-4 h-4 cursor-pointer hover:opacity-75 transition" />
            
          </Button>
        </div>)

}

        <p className="text-lg text-muted-foreground">{user.email}</p>
        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
          {user.role}
        </span>
      </div>
    </div>


)
}

export default UserIdentity
