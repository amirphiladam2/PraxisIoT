import React from 'react';
import { Text, View } from 'react-native';

interface StatusNumberProps {
  title: string;
  number: number;
  status?: 'online' | 'offline' | 'warning'|'';
  unit?: string;
}

const StatusNumber = ({ title, number, status, unit }: StatusNumberProps) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    warning: 'bg-orange-500',

  };

  return (
    <View className="bg-white/10 rounded-xl p-4 justify-center h-100 min-w-[120px] border border-white/20 shadow-md">
      <View className="flex-row justify-between items-center">
        <Text className="text-l text-white/40 uppercase tracking-wide">
          {title}
        </Text>
      </View>
      <View className="flex-row items-baseline">
        <Text className="text-3xl font-bold text-white mt-4">{number}</Text>
        {unit && <Text className="text-base text-white/40 ml-1">{unit}</Text>}
         {status && (
          <View className={`w-4 h-4 rounded-full mx-4 ${statusColors[status]}`} />
        )}
      </View>
    </View>
  );
};

export default StatusNumber;