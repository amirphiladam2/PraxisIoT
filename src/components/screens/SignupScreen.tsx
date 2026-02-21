import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { useAuth } from '@/src/hooks/useAuth';
import InputField from '@/src/components/Forms/InputField';
import PrimaryButton from '../Buttons/PrimaryButton';
import { useRouter } from 'expo-router';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { signupSchema, SignupFormData } from '../schemas/authSchema';

const SignupScreen = () => {
  const { signUp, loading } = useAuth();
  const router=useRouter();
  const { control, handleSubmit, formState: { errors } } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
  });
  const onsignup = async (data: SignupFormData) => {
      const { email, password } = data
  
      const { error } = await signUp(email, password)
  
      if (error) {
        console.log(error.message)
        return
      }
      router.replace("/Dashboard")
    }
  return (
    <View className='flex-1 px-4 gap-2 mt-4'>
      <Controller
        control={control}
        name='name'
        render={({ field: { onChange, onBlur, value } }) => (
          <InputField
            icon="person"
            placeholder="Enter your name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.name?.message}
          />)}
      />
      <Controller
        control={control}
        name='email'
        render={({ field: { onChange, onBlur, value } }) => (
          <InputField
            icon="mail"
            placeholder="Enter your email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />)}
      />

      <Controller
        control={control}
        name='password'
        render={({ field: { onChange, onBlur, value } }) => (
          <InputField
            icon="lock-closed"
            placeholder="Enter your password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
            secureTextEntry
          />)}
      />
      <Controller
        control={control}
        name='confirmPassword'
        render={({ field: { onChange, onBlur, value } }) => (
          <InputField
            icon="lock-closed"
            placeholder="Confirm your password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.confirmPassword?.message}
            secureTextEntry
          />)}
      />
       <PrimaryButton
         title="Sign Up"
         onPress={handleSubmit(onsignup)}
         disabled={loading}
         loading={loading}
      />
    </View>
  )
}

export default SignupScreen