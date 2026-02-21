import {Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';
import { socialImages } from '@/src/Data/socialImages';
import { useAuth } from '@/src/hooks/useAuth';
import InputField from '@/src/components/Forms/InputField';
import SocialButton from '../Buttons/SocialButton';
import PrimaryButton from '../Buttons/PrimaryButton';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { loginSchema, LoginFormData } from '../schemas/authSchema';

const LoginScreen = () => {
  const { google } = socialImages;
  const router = useRouter();
  const { signIn, loading } = useAuth();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLogin = async (data: LoginFormData) => {
    const { email, password } = data

    const { error } = await signIn(email, password)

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
      <PrimaryButton
         title="Login"
         onPress={handleSubmit(onLogin)}
         disabled={loading}
         loading={loading}
      />

      <View className='flex-row items-center'>
        <View className='flex-1 h-[1px] bg-white/40' />
        <Text className='mx-2 text-white'>OR</Text>
        <View className='flex-1 h-[1px] bg-white/40' />
      </View>
      <SocialButton
        title="Google"
        image={google}
        onPress={() => console.log("Google Button Pressed")}
      />
    </View>
  )
}
export default LoginScreen