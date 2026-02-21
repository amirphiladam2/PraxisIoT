import {  Text, View, Dimensions, TouchableOpacity,
   KeyboardAvoidingView, ScrollView, Platform } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { LinearGradient } from "expo-linear-gradient"
import Lottie from "lottie-react-native"

import LoginScreen from '@/src/components/screens/LoginScreen'
import SignupScreen from '@/src/components/screens/SignupScreen'

const { width } = Dimensions.get('window')
const GRADIENT = ["#0d1e4d",'#041133'] as const;
const AuthScreen = () => {
  const [activeTab, setActiveTab] = useState('login')
  const isLogin = activeTab === 'login'
  return (
    <SafeAreaView edges={['right', 'left', 'bottom']}
      style={{ flex: 1, backgroundColor: "#060220" }}>
      <LinearGradient
        colors={GRADIENT}
        locations={[0.3, 1]}
        style={{ flex: 1 }}
      >
        <View style={{ width: width * 0.9, height: width * 0.9, marginBottom: 20 }}>
          <Lottie source={require("@/src/assets/animations/Smart City.json")}
            autoPlay loop
            style={{ width: '100%', height: '100%' }}
          />
        </View>
        <View className='flex-1 px-4'>
          <KeyboardAvoidingView
            behavior={"padding"}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
          >
            <ScrollView
              contentContainerStyle={{ flexGrow: 1 }}
              showsVerticalScrollIndicator={false}
            >
              <Text className='text-[16px] font-semibold text-white text-center'>{isLogin ? "Sign In to Your Account" : "Create an Account"}</Text>
              {isLogin ? <LoginScreen /> : <SignupScreen />}
              <View className='flex-row justify-center mt-2'>
                <Text className='text-white'>{isLogin ? "Don't have an account?" : "Already have an account?"}</Text>
                <TouchableOpacity onPress={() => { setActiveTab(isLogin ? "signup" : "login") }}>
                  <Text className='text-base text-dataBlue mx-2 underline font-semibold'>{isLogin ? "SignUp" : "Login"}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </LinearGradient>
    </SafeAreaView>
  )
}

export default AuthScreen