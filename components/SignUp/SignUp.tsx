'use client';

import { Card ,CardContent,CardDescription,CardHeader,CardFooter,CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Field,FieldLabel,FieldError } from '../ui/field';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';

import { authClient } from '@/lib/auth-client';
import {useForm,SubmitHandler} from 'react-hook-form';

import z from 'zod';

import {zodResolver} from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

 const schema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email({ message: "Invalid email address" }),

    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),

    confirmPassword: z
      .string()
      .min(8, { message: "Confirm password is required" }),

    terms: z
      .boolean()
      .refine((val) => val === true, {
        message: "You must accept the terms and conditions",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });


export default function SignUp() {
   
const router=useRouter();
   const {register,handleSubmit,setValue,setError,formState:{errors , isSubmitting}}= useForm({
    resolver: zodResolver(schema)
  });
  
   const onSubmit: SubmitHandler<z.infer<typeof schema>> = async(userData) =>{
    
    await authClient.signUp.email({
        email: userData?.email,
        password: userData.password,
        callbackURL: '/',
        name: userData?.name
    },{
       onRequest: () => {
            // toast.loading(`Signing up user:`,{position:'bottom-right'})
        },   
      onSuccess: () => {    
                    toast.success(`User signed up successfully`,{position:'bottom-right'})

  router.refresh();   
  router.push("/");      },
      onError:(err)=>{


  toast.error(err?.error?.message || "Signup failed",{position:'bottom-right'})

  setError("root", {
    message: err?.error?.message || "Signup failed",
    
  });      }
    })
    
    
    // await new Promise((resolve) => setTimeout(resolve, 2000));
    
  }

    return (
    <Card className="w-full max-w-md mx-auto mt-10 shadow-2xl   transition-colors duration-300">
  <CardContent className="p-10">
    <CardHeader className="px-0 mb-12 text-center">
      <CardTitle className="text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100 mb-3">
        Create Account
      </CardTitle>
      <CardDescription className="text-base text-gray-500 dark:text-gray-400">
        Please enter your details to create your account.
      </CardDescription>
    </CardHeader>

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      
      {/* Name */}
      <Field>
        <FieldLabel className="text-sm font-semibold text-gray-700 dark:text-gray-200 ml-1">
          Name
        </FieldLabel>
        <Input
          type="text"
          {...register('name', { required: 'name is required' })}          
          placeholder="john doe"
          className="h-10 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors?.name && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.name?.message}
          </FieldError>
        )}
      </Field>

      {/* Email */}
      <Field>
        <FieldLabel className="text-sm font-semibold text-gray-700 dark:text-gray-200 ml-1">
          Email Address
        </FieldLabel>
        <Input
          type="email"
          {...register('email', { required: 'Email is required' })}          
          placeholder="name@company.com"
          className="h-10 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors?.email && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.email?.message}
          </FieldError>
        )}
      </Field>

      {/* Password */}
      <Field>
        <FieldLabel className="text-sm font-semibold text-gray-700 dark:text-gray-200 ml-1">
          Password
        </FieldLabel>
        <Input
          type="password"
          {...register('password', { required: 'Password is required' })}
          placeholder="********"
          className="h-10 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors?.password && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.password?.message}
          </FieldError>
        )}
      </Field>

      {/* Confirm Password */}
      <Field>
        <FieldLabel className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          Confirm Password
        </FieldLabel>
        <Input
          type="password"
          {...register('confirmPassword', { 
            required: 'Please confirm your password',
            validate: (value, formValues) => value === formValues.password || 'Passwords do not match'
          })}
          placeholder="********"
          className="h-10 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors?.confirmPassword && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.confirmPassword?.message}
          </FieldError>
        )}
      </Field>

      {/* Terms & Submit */}
      <div className="pt-2 space-y-6">
        <Field orientation="horizontal">
          <Checkbox
            id="terms"
            required
            className="h-5 w-5 border-gray-400 dark:border-gray-600"
            {...register('terms', { required: 'You must agree to the terms' })}
            onCheckedChange={(checked) => setValue('terms', checked as boolean, { shouldValidate: true })}
          />
          <FieldLabel
            htmlFor="terms"
            className="text-sm text-gray-600 dark:text-gray-300 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            I agree to the terms and conditions
          </FieldLabel>
        </Field>
        {errors?.terms && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.terms?.message}
          </FieldError>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-12 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-blue-100 dark:shadow-none"
        >
          {isSubmitting ? 'Creating account...' : 'Sign Up'}
        </Button>
      </div>
    </form>

    <CardFooter className="mt-10 p-0 justify-center">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Already have an account?{' '}
        <Button
        variant={'link'} 
        onClick={()=>{router.push("/log-in")}}
          
          className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors hover:underline underline-offset-4"
        >
          Log in
        </Button>
      </p>
    </CardFooter>
  </CardContent>
</Card>

);
}
