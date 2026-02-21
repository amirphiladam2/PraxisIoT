import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Ionicons } from "@expo/vector-icons"

type InputFieldProps = {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  onBlur: () => void;
  error?: string;
}

const InputField = ({ label, icon, placeholder, value, onBlur,
  onChangeText, secureTextEntry = false, error }: InputFieldProps) => {
  const [hidePassword, setHidePassword] = useState<boolean>(secureTextEntry)
  return (
    <View className="mb-4 w-full">
      <View className={`flex-row items-center w-full px-4 bg-white/10 border rounded-xl py-1 ${error ? 'border-red-600' : 'border-white/20'
        }`}>
        {icon && (
          <Ionicons name={icon} size={22} color="#ccc" />
        )}

        <TextInput
          className='flex-1 text-base text-white px-4'
          onBlur={onBlur}
          placeholder={placeholder}
          placeholderTextColor="#666"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && hidePassword}
        />

        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidePassword(prev => !prev)}>
            <Ionicons
              name={hidePassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#ccc"
            />
          </TouchableOpacity>

        )}
      </View>
      {error && (
        <Text className='text-red-600 text-xs mt-1 ml-1'>
          {error}
        </Text>
      )}
    </View>
  )
}

export default InputField

