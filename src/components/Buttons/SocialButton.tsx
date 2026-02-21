import { ImageSourcePropType, Text,TouchableOpacity,Image } from 'react-native'
import React from 'react'

type SocialButtonProps={
    title:string;
    image:ImageSourcePropType;
    onPress:()=>void;
}
const SocialButton = ({title,image,onPress}:SocialButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress}
    className='flex-row w-full py-4 justify-center items-center border border-white/20 bg-white/10 rounded-2xl'
    >
        <Image 
          source={image}
          className='w-6 h-6'
          resizeMode='contain'
        />
      <Text className='text-base text-white font-semibold mx-2'>Sign In with {title}</Text>
    </TouchableOpacity>
  )
}

export default SocialButton

