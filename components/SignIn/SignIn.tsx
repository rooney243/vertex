'use client';
import { Card ,CardContent,CardDescription,CardHeader,CardFooter,CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Field,FieldLabel,FieldError } from '../ui/field';
import { Button } from '../ui/button';

import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import {useForm,SubmitHandler} from 'react-hook-form';

import z from 'zod';

import {zodResolver} from '@hookform/resolvers/zod';
import { toast } from 'sonner';


 const schema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email({ message: "Invalid email address" }),

    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),

  });


export default function SignIn() {
   const router=useRouter();
    const {register,handleSubmit,setError,formState:{errors , isSubmitting}}= useForm({
        resolver: zodResolver(schema)
      });

 const onSubmit: SubmitHandler<z.infer<typeof schema>> = async(userData) =>{
    
  await authClient.signIn.email({
        email: userData?.email,
        password: userData.password,
        callbackURL: '/',
    },{
       onRequest: () => {

                    toast.loading('Signing in user',{position:'bottom-right'})

        },   
      onSuccess: () => {    
        toast.success('User signed in successfully',{position:'bottom-right'})
  // router.refresh();   
  router.push("/");      },
      onError:(err)=>{

  setError("root", {
    message: err?.error?.message || "Sign in failed",
            
  });      
toast.error(err?.error?.message || "Sign in failed",{position:'bottom-right'})


}

    })
    
    
    
  }


    return (
<>
        {/* Left Side: Sign In Form */}
<Card className="w-full max-w-md mx-auto mt-10 shadow-2xl bg-white dark:bg-gray-900 transition-colors duration-300">
  <CardContent className="p-10">
    <CardHeader className="px-0 mb-12 text-center">
      <CardTitle className="text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100 mb-3">
        Welcome Back
      </CardTitle>
      <CardDescription className="text-base text-gray-500 dark:text-gray-400">
        Please enter your details to log in to your account.
      </CardDescription>
    </CardHeader>

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      <Field>
        <FieldLabel className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
          Email Address
        </FieldLabel>
        <Input
          type="email"
          {...register('email', { required: 'email is required' })}
          placeholder="name@company.com"
          className="h-10 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors?.email && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.email?.message}
          </FieldError>
        )}
      </Field>

      <Field>
        <FieldLabel className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
          Password
        </FieldLabel>
        <Input
          type="password"
          {...register('password', { required: 'password is required' })}
          placeholder="********"
          className="h-10 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors?.password && (
          <FieldError className="text-xs text-red-500 font-medium">
            {errors?.password?.message}
          </FieldError>
        )}
      </Field>

      <Field className="flex items-center justify-between">
        <label className="flex items-center text-sm text-gray-600 dark:text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          Remember me
        </label>
        <Button
          variant={'link'}
          className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          Forgot password?
        </Button>
      </Field>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-blue-100 dark:shadow-none"
      >
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>

    <CardFooter className="mt-10 p-0 justify-center">
      <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        Don&apos;t have an account?{' '}
        <Button
        variant={'link'}
        onClick={()=>{router.push("/register")}}
          className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
        >
          Create an account
        </Button>
      </p>
    </CardFooter>
  </CardContent>
</Card>

            {/* Right Side: High Resolution Illustration */}
           
        </>
    );
}