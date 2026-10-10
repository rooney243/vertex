'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Field,  FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Pencil } from 'lucide-react'
import { EditInstructor } from '@/actions/admin/instructor/edit-instructor'

const FormBioSchema = z.object({
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
  specialization: z.string().min(2, 'Specialization is required')
})

type FormBioData = z.infer<typeof FormBioSchema>

interface formBioPropsType{
  instructor:{
    bio:string
    specialization:string | null
    id:string
  }
}
const FormBio = ({instructor}:formBioPropsType) => {

    
  const { register, handleSubmit, formState: { errors } } = useForm<FormBioData>({
    resolver: zodResolver(FormBioSchema),
    defaultValues: {
      bio: instructor?.bio,
      specialization: instructor?.specialization ?? ''
    }
  })
  
  const onSubmit =async (data: FormBioData) => {
    

   await EditInstructor({id:instructor.id,...data})

  }

  return (
    <Dialog>
      <form onSubmit={handleSubmit(onSubmit)} id='form-bio'>
        <DialogTrigger asChild>
          <Pencil className="w-4 h-4 cursor-pointer hover:opacity-75 transition" />
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="bio">Bio</FieldLabel>
              <Textarea 
                id="bio" 
                placeholder="Share your experience and background..." 
                {...register('bio')}
              />
              {errors.bio && <FieldError>{errors.bio.message}</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor="specialization">Specialization</FieldLabel>
              <Input 
                id="specialization" 
                placeholder="Your area of expertise" 
                // defaultValue={true}
                {...register('specialization')}
              />
              {errors.specialization && <FieldError>{errors.specialization.message}</FieldError>}
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" form='form-bio' variant={'default'}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default FormBio