import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'

type PrimaryButtonProps={
    title:string;
    onPress:()=>void;
    disabled?:boolean;
    loading?:boolean;
}
const PrimaryButton = ({title,onPress,disabled,loading}:PrimaryButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}
      className='w-full py-4 items-center justify-center bg-dataBlue rounded-xl'
    >
      {loading?(
        <ActivityIndicator color="#fff"/>
      ):(
         <Text className='text-white font-semibold'>{title}</Text>
      )
    } 
    </TouchableOpacity>
  )
}

export default PrimaryButton
