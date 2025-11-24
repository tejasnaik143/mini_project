import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import AddWordScreen from "../screens/AddWordScreen";
import DeleteWordScreen from "../screens/DeleteWordScreen";
import SearchWordScreen from "../screens/SearchWordScreen";
import DictionaryScreen from "../screens/DictionaryScreen";

export type RootStackParamList = {
  Home: undefined;
  AddWord: undefined;
  DeleteWord: undefined;
  SearchWord: undefined;
  Dictionary: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AddWord" component={AddWordScreen} />
      <Stack.Screen name="DeleteWord" component={DeleteWordScreen} />
      <Stack.Screen name="SearchWord" component={SearchWordScreen} />
      <Stack.Screen name="Dictionary" component={DictionaryScreen} />
    </Stack.Navigator>
  );
}
