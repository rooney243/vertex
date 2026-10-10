'use client'
import { addSubCategory } from '@/actions/admin/subCategory/add-sub-category'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'

const SubCategoryDialog = ({categoryId }:{categoryId:string}) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      title: ''
    }
  })

  const onSubmit = async (data:{title:string}) => {
    
    await addSubCategory(data.title,categoryId)
 
    reset()
  }

  return (

   <Dialog>
      
      <DialogTrigger asChild>
          <Button variant={'outline'} >
            New Category
          </Button>
      </DialogTrigger>

    <DialogContent>

 <DialogHeader >

      <DialogTitle>
        Create Category
      </DialogTitle>

      <DialogDescription>
                    Create a new category for your platform.
      </DialogDescription>

        
      
    </DialogHeader>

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

export default SubCategoryDialog