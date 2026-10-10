'use client'
import { editSubCategory } from '@/actions/admin/subCategory/edit-sub-category'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Pencil } from 'lucide-react'
import React from 'react'
import { useForm } from 'react-hook-form'

const EditDialog = ({idDialog}:{idDialog:string}) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      title: ''
    }
  })

  const onSubmit = async (data:{title:string}) => {


    await editSubCategory({ id: idDialog, title: data.title })
 
    reset()
  }

  return (
   <Dialog>
            <DialogContent>

    <DialogHeader>
      <DialogTrigger asChild>
         <Pencil        
              className="w-4 h-4 cursor-pointer  hover:text-sky-600 transition"
 />
      </DialogTrigger>
      
    </DialogHeader>
      
      

      <DialogTitle>
        Edit Category
      </DialogTitle>

      <DialogDescription>
                    Edit the details of your category.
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
          </DialogClose >
          <Button variant={'outline'} type='submit'
          >Edit Category</Button>
     </DialogFooter> 

           </form>
  
    </DialogContent>


          

      
   </Dialog>
  )
}

export default EditDialog