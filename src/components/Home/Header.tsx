import { ImageSourcePropType, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Entypo from '@expo/vector-icons/Entypo';

type HeaderProps = {
  title?: string;
  subtitle: string;
  image?: ImageSourcePropType;
  onPress?: () => void;
}
const Header = ({ title, subtitle, image, onPress }: HeaderProps) => {

  return (
    <View className='w-full h-24 border-b-[0.3px] border-white/10'>
      <View className='flex-1 flex-row items-center'>
        <View className='w-16 h-16 bg-white/10 border border-white rounded-full overflow-hidden mx-4'>
          <Image
            source={image}
            className='w-full h-full'
            resizeMode='cover'
          />
        </View>
        <View className='flex-1'>
          <Text className='text-white font-bold text-2xl'>{title}</Text>
          <Text className='text-white'>{subtitle}</Text>
        </View>
        <TouchableOpacity onPress={onPress}
          className='mr-4 self-start'
        >
          <Entypo name="menu" size={34} color="white"
            style={{ padding: 6 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}
export default Header

