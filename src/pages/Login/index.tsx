import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';

import { StackNavigationProp } from '../../@types/navigation';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { styles } from './styles';
import Logo from '../../assets/logo.png';

export default function Login() {
  const navigation = useNavigation<StackNavigationProp>();
  const passwordInputRef = useRef<TextInput>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  function validateFields(): boolean {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'O e-mail do feirante é obrigatório.';
    } else if (!email.includes('@')) {
      newErrors.email = 'Digite um endereço de e-mail válido.';
    }

    if (!password.trim()) {
      newErrors.password = 'A senha de acesso é obrigatória.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleLogin() {
    if (!validateFields()) {
      return;
    }

    setLoading(true);

    // Simulação de autenticação com credenciais da banca
    setTimeout(() => {
      setLoading(false);

      if (
        email.trim().toLowerCase() === 'feirante@banca.com' &&
        password === '123456'
      ) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'BottomRoutes' }],
        });
      } else {
        Alert.alert(
          'Acesso Negado',
          'Credenciais inválidas. Verifique o e-mail e a senha informados.'
        );
      }
    }, 1200);
  }

  return (
    <KeyboardAvoidingView
      style={styles.flexContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerSection}>
          <View style={styles.logoBadge}>
            <Image source={Logo} style={styles.logo} />
          </View>
          <Text style={styles.brandTitle}>Banca Raiz & Sabor</Text>
          <Text style={styles.brandSubtitle}>
            Gestão de Estoque e Controle de Hortifrúti
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.cardHeading}>Acesso ao Caixa / Estoque</Text>

          <Input
            label="E-mail do Feirante"
            placeholder="ex: feirante@banca.com"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            onSubmitEditing={() => passwordInputRef.current?.focus()}
            IconLeft={MaterialIcons}
            iconLeftName="storefront"
            errorMessage={errors.email}
          />

          <Input
            ref={passwordInputRef}
            label="Senha"
            placeholder="Digite sua senha"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            secureTextEntry={!showPassword}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
            IconLeft={MaterialIcons}
            iconLeftName="lock-outline"
            IconRight={Ionicons}
            iconRightName={showPassword ? 'eye-off-outline' : 'eye-outline'}
            onIconRightPress={() => setShowPassword((prev) => !prev)}
            errorMessage={errors.password}
          />

          <Button
            title="Abrir Banca"
            iconName="log-in-outline"
            loading={loading}
            onPress={handleLogin}
          />
        </View>

        <View style={styles.credentialsHintBox}>
          <Text style={styles.hintTitle}>Credenciais de Demonstração:</Text>
          <Text style={styles.hintText}>E-mail: feirante@banca.com</Text>
          <Text style={styles.hintText}>Senha: 123456</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}