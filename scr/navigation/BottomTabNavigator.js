import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DrawerNavigator from './DrawerNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home"
       component={DrawerNavigator}
       options={ {
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
        ),
       }}/>

      <Tab.Screen name="Profile" 
      component={ProfileScreen}
      options={
        {
          tabBarIcon:(color,size)=>(
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }
      } />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;