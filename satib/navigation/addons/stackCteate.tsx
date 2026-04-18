import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type {
  AppStackParamList,
  ChatStackParamList,
  HomeStackParamList,
  MenuStackParamList,
  RootStackParamList
} from '../types';
import { createStackNavigator } from '@react-navigation/stack';


export const options = { headerShown: false };
export const Stack = createNativeStackNavigator<AppStackParamList>();
export const ChatStack = createNativeStackNavigator<ChatStackParamList>();
export const ProfileStack = createNativeStackNavigator<AppStackParamList>();
export const HomeStack = createNativeStackNavigator<HomeStackParamList>();
export const MenuStack = createNativeStackNavigator<MenuStackParamList>();
export const RootStack = createStackNavigator<RootStackParamList>();
