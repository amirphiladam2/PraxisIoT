import { StyleSheet, Text, View,ScrollView } from 'react-native'
import React from 'react'

import { socialImages } from '@/src/Data/socialImages'

import { LinearGradient } from 'expo-linear-gradient'
import Header from '@/src/components/Home/Header'
import StatusNumber from '@/src/components/Cards/StatusNumber'

const Dashboard = () => {
  const{profileholder}=socialImages;
  return (
      <LinearGradient
        colors={["#040c23",'#041133']}
        locations={[0.3,0.9]}
        style={{flex:1}}
      >
     <Header 
       title='PraxisIoT'
       subtitle='ENGINEERING DASHBOARD'
       image={profileholder}
       />
        <View className="flex-row justify-center p-4 gap-2">
        <StatusNumber 
          title="TOTAL" 
          number={6} 
          unit="Nodes"
        />
        <StatusNumber 
          title="ONLINE" 
          number={5} 
          status="online" 
        />

        <StatusNumber 
          title="OFFLINE" 
          number={1} 
          status="offline" 
        />
        </View>
     </LinearGradient>
  )
}

export default Dashboard

const styles = StyleSheet.create({});
