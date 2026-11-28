import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons, FontAwesome5, Octicons } from '@expo/vector-icons';

import { ProductUnit } from '../../@types';
import { useEstoque } from '../../context/EstoqueContext';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { LogoutButton } from '../../components/LogoutButton';
import { styles } from './styles';

const UNITS: { label: string; value: ProductUnit }[] = [
  { label: 'Quilo (kg)', value: 'kg' },
  { label: 'Unidade (un)', value: 'un' },
  { label: 'Maço', value: 'maço' },
  { label: 'Caixa (cx)', value: 'cx' },
  { label: 'Bandeja', value: 'bandeja' },
];

export default function CadastroProduto() {
  const { addProduct } = useEstoque();

  const priceInputRef = useRef<TextInput>(null);
  const quantityInputRef = useRef<TextInput>(null);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<ProductUnit>('kg');
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    price?: string;
    quantity?: string;
  }>({});

  function parseNumericValue(raw: string): number {
    return parseFloat(raw.replace(',', '.'));
  }

  function validateForm(): boolean {
    const newErrors: { name?: string; price?: string; quantity?: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Informe o nome do item da feira.';
    }

    const parsedPrice = parseNumericValue(price);
    if (!price.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      newErrors.price = 'Informe um preço válido maior que R$ 0,00.';
    }

    const parsedQty = parseNumericValue(quantity);
    if (!quantity.trim() || Number.isNaN(parsedQty) || parsedQty < 0) {
      newErrors.quantity = 'Informe uma quantidade inicial válida.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleRegisterProduct() {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      addProduct({
        name: name.trim(),
        price: parseNumericValue(price),
        quantity: parseNumericValue(quantity),
        unit,
      });

      setLoading(false);
      Alert.alert(
        'Item Adicionado à Banca!',
        `"${name.trim()}" foi registrado no estoque com sucesso.`
      );

      setName('');
      setPrice('');
      setQuantity('');
      setUnit('kg');
      setErrors({});
    }, 600);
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
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name="sprout-outline"
              size={32}
              color={styles.iconColor.color}
            />
          </View>
          <View style={styles.headerTextGroup}>
            <Text style={styles.headerTitle}>Novo Item da Banca</Text>
            <Text style={styles.headerSubtitle}>
              Abasteça o inventário com produtos frescos
            </Text>
          </View>
          <LogoutButton />
        </View>

        <View style={styles.formCard}>
          <Input
            label="Nome do Produto"
            placeholder="Ex: Mandioca Descascada, Alface Crespa..."
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            returnKeyType="next"
            onSubmitEditing={() => priceInputRef.current?.focus()}
            IconLeft={Octicons}
            iconLeftName="tag"
            errorMessage={errors.name}
          />

          <Text style={styles.sectionLabel}>Unidade de Medida</Text>
          <View style={styles.unitRow}>
            {UNITS.map((item) => {
              const isSelected = unit === item.value;
              return (
                <TouchableOpacity
                  key={item.value}
                  style={[styles.unitChip, isSelected && styles.unitChipSelected]}
                  onPress={() => setUnit(item.value)}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      styles.unitChipText,
                      isSelected && styles.unitChipTextSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Input
            ref={priceInputRef}
            label={`Preço por ${unit} (R$)`}
            placeholder="Ex: 7,50"
            keyboardType="decimal-pad"
            value={price}
            onChangeText={(text) => {
              setPrice(text);
              if (errors.price) setErrors((prev) => ({ ...prev, price: undefined }));
            }}
            returnKeyType="next"
            onSubmitEditing={() => quantityInputRef.current?.focus()}
            IconLeft={FontAwesome5}
            iconLeftName="coins"
            errorMessage={errors.price}
          />

          <Input
            ref={quantityInputRef}
            label={`Quantidade Inicial (${unit})`}
            placeholder="Ex: 15"
            keyboardType="decimal-pad"
            value={quantity}
            onChangeText={(text) => {
              setQuantity(text);
              if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
            }}
            returnKeyType="done"
            onSubmitEditing={handleRegisterProduct}
            IconLeft={Octicons}
            iconLeftName="package"
            errorMessage={errors.quantity}
          />

          <Button
            title="Adicionar à Banca"
            iconName="checkmark-circle-outline"
            loading={loading}
            onPress={handleRegisterProduct}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}