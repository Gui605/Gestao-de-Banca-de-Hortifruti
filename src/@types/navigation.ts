//projeto final/src/@types/navigation.ts
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

// Rotas do Stack Navigator (Fluxo de Autenticação)
export type RootStackParamList = {
  Login: undefined;
  BottomRoutes: undefined;
};

// Rotas do Bottom Tab Navigator (Área Logada da Banca)
export type BottomTabParamList = {
  CadastroProduto: undefined;
  ControleEstoque: undefined;
  SaidaProduto: undefined;
};

export type StackNavigationProp = NativeStackNavigationProp<RootStackParamList>;
export type TabNavigationProp = BottomTabNavigationProp<BottomTabParamList>;