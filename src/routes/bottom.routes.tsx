//projeto final/src/routes/bottom.routes.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from '../@types/navigation';
import { CustomTabBar } from '../components/CustomTabBar';

import CadastroProduto from '../pages/CadastroProduto';
import ControleEstoque from '../pages/ControleEstoque';
import SaidaProduto from '../pages/SaidaProduto';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export function BottomRoutes() {
  return (
    <Tab.Navigator
      initialRouteName="ControleEstoque"
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="CadastroProduto"
        component={CadastroProduto}
        options={{
          title: 'Cadastrar',
          tabBarLabel: 'Cadastrar',
        }}
      />
      <Tab.Screen
        name="ControleEstoque"
        component={ControleEstoque}
        options={{
          title: 'Banca / Estoque',
          tabBarLabel: 'Estoque',
        }}
      />
      <Tab.Screen
        name="SaidaProduto"
        component={SaidaProduto}
        options={{
          title: 'Dar Baixa',
          tabBarLabel: 'Saída',
        }}
      />
    </Tab.Navigator>
  );
}