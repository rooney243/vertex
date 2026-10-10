'use client'
import { addCategory } from '@/actions/admin/category/add-category'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'

const CategoryDialog = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      title: ''
    }
  })

  const onSubmit = async (data:{title:string}) => {


    await addCategory(data.title)
 
    reset()
  }

  return (
   <Dialog>
    <DialogHeader>
      <DialogTrigger asChild>
        <Button variant={'outline'} className='w-fit'>
          New Category
        </Button>
      </DialogTrigger>
      
    </DialogHeader>
      
      
            <DialogContent>

      <DialogTitle>
        Create Category
      </DialogTitle>

      <DialogDescription>
                    Create a new category for your platform.
      </DialogDescription>

<form onSubmit={handleSubmit(onSubmit)}>


        <Field>
          <FieldLabel htmlFor='title'>Title</FieldLabel>

          <Input 
            id='title' 
            type='text' 
            placeholder='programming'
            {...register('title', { required: 'Category title is required' })}
          />
          
          {errors.title && <FieldError>{errors.title.message}</FieldError>}
        
        </Field>
    <DialogFooter className='mt-5'>
          <DialogClose asChild> 
            <Button variant={'ghost'} >cancel</Button>
          </DialogClose>
          <Button variant={'outline'} type='submit'
          >ADD Category</Button>
     </DialogFooter> 

           </form>
  
    </DialogContent>


          

      
   </Dialog>
  )
}

export default CategoryDialog