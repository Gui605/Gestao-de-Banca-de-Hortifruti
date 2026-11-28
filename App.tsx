import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EstoqueProvider } from './src/context/EstoqueContext';
import Routes from './src/routes';
import { theme } from './src/global/themes';

export default function App() {
  return (
    <SafeAreaProvider>
      <EstoqueProvider>
        <StatusBar style="dark" backgroundColor={theme.Colors.bgScreen} />
        <Routes />
      </EstoqueProvider>
    </SafeAreaProvider>
  );
}