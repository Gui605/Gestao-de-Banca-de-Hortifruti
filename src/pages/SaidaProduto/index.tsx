import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import {
  MaterialCommunityIcons,
  Ionicons,
} from '@expo/vector-icons';

import { Product } from '../../@types';
import { useEstoque } from '../../context/EstoqueContext';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { LogoutButton } from '../../components/LogoutButton';
import { styles } from './styles';

export default function SaidaProduto() {
  const { products, registerOutput } = useEstoque();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [outputAmount, setOutputAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);

  // Filtra os produtos da banca conforme a barra de busca
  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return products;
    return products.filter((item) =>
      item.name.toLowerCase().includes(normalizedQuery)
    );
  }, [products, searchQuery]);

  // Busca o produto selecionado atualizado diretamente do contexto
  const selectedProduct: Product | undefined = useMemo(() => {
    return products.find((item) => item.id === selectedProductId);
  }, [products, selectedProductId]);

  function handleSelectProduct(product: Product) {
    setSelectedProductId(product.id);
    setIsDropdownOpen(false);
    setErrorMessage(undefined);
  }

  function handleSearchChange(text: string) {
    setSearchQuery(text);
    if (!isDropdownOpen) {
      setIsDropdownOpen(true);
    }
  }

  function handleConfirmOutput() {
    if (!selectedProduct) {
      Alert.alert(
        'Selecione um Produto',
        'Escolha um item da banca na lista suspensa antes de registrar a baixa.'
      );
      return;
    }

    const parsedAmount = parseFloat(outputAmount.replace(',', '.'));

    if (!outputAmount.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMessage('Informe uma quantidade válida maior que zero.');
      return;
    }

    if (parsedAmount > selectedProduct.quantity) {
      setErrorMessage(
        `Saldo insuficiente! Máximo disponível: ${selectedProduct.quantity} ${selectedProduct.unit}.`
      );
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const result = registerOutput(selectedProduct.id, parsedAmount);
      setLoading(false);

      if (result.success) {
        Alert.alert('Baixa Registrada!', result.message);
        setOutputAmount('');
        setErrorMessage(undefined);
      } else {
        Alert.alert('Não foi possível dar baixa', result.message);
      }
    }, 500);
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
        {/* Cabeçalho da Tela */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name="basket-minus-outline"
              size={32}
              color={styles.secondaryIcon.color}
            />
          </View>
          <View style={styles.headerTextGroup}>
            <Text style={styles.headerTitle}>Saída / Baixa de Estoque</Text>
            <Text style={styles.headerSubtitle}>
              Registre vendas ou retiradas da banca
            </Text>
          </View>
          <LogoutButton />
        </View>

        <View style={styles.formCard}>
          {/* 1. Barra de Busca */}
          <Input
            label="Buscar Produto na Banca"
            placeholder="Digite o nome (ex: Tomate, Banana...)"
            value={searchQuery}
            onChangeText={handleSearchChange}
            IconLeft={Ionicons}
            iconLeftName="search-outline"
            IconRight={searchQuery ? Ionicons : undefined}
            iconRightName={searchQuery ? 'close-circle' : undefined}
            onIconRightPress={() => {
              setSearchQuery('');
              setIsDropdownOpen(true);
            }}
          />

          {/* 2. Lista Suspensa (Seletor de Produto) */}
          <Text style={styles.sectionLabel}>Selecionar Item para Baixa</Text>
          <TouchableOpacity
            style={[
              styles.dropdownTrigger,
              isDropdownOpen && styles.dropdownTriggerActive,
            ]}
            onPress={() => setIsDropdownOpen((prev) => !prev)}
            activeOpacity={0.8}
          >
            <View style={styles.dropdownTextContainer}>
              {selectedProduct ? (
                <>
                  <Text style={styles.selectedName} numberOfLines={1}>
                    {selectedProduct.name}
                  </Text>
                  <Text style={styles.selectedStock}>
                    Saldo atual: {selectedProduct.quantity} {selectedProduct.unit}
                  </Text>
                </>
              ) : (
                <Text style={styles.placeholderText}>
                  Toque para escolher um produto ({filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'encontrado' : 'encontrados'})
                </Text>
              )}
            </View>

            <Ionicons
              name={isDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={styles.mutedIcon.color}
            />
          </TouchableOpacity>

          {/* Opções da Lista Suspensa */}
          {isDropdownOpen && (
            <View style={styles.dropdownList}>
              {filteredProducts.length === 0 ? (
                <View style={styles.emptyDropdown}>
                  <Text style={styles.emptyDropdownText}>
                    Nenhum produto corresponde a "{searchQuery}".
                  </Text>
                </View>
              ) : (
                filteredProducts.map((item, index) => {
                  const isSelected = item.id === selectedProductId;
                  const isOutOfStock = item.quantity <= 0;

                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.dropdownItem,
                        index < filteredProducts.length - 1 &&
                          styles.dropdownItemBorder,
                        isSelected && styles.dropdownItemSelected,
                      ]}
                      onPress={() => handleSelectProduct(item)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.dropdownItemInfo}>
                        <Text
                          style={[
                            styles.dropdownItemName,
                            isSelected && styles.dropdownItemNameSelected,
                          ]}
                        >
                          {item.name}
                        </Text>
                        <Text
                          style={[
                            styles.dropdownItemStock,
                            isOutOfStock && styles.dropdownItemOutOfStock,
                          ]}
                        >
                          {isOutOfStock
                            ? 'Esgotado (0 disponível)'
                            : `Disponível: ${item.quantity} ${item.unit}`}
                        </Text>
                      </View>

                      {isSelected && (
                        <Ionicons
                          name="checkmark-circle"
                          size={20}
                          color={styles.primaryIcon.color}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          )}

          {selectedProduct && (
            <View style={styles.selectedBanner}>
              <Text style={styles.bannerLabel}>Produto selecionado</Text>
              <Text style={styles.bannerValue}>
                Saldo disponível:{' '}
                <Text style={styles.bannerHighlight}>
                  {selectedProduct.quantity} {selectedProduct.unit}
                </Text>
              </Text>
            </View>
          )}

          <Input
            label="Quantidade para Baixa"
            placeholder="Informe a quantidade"
            keyboardType="decimal-pad"
            value={outputAmount}
            onChangeText={(text) => {
              setOutputAmount(text);
              setErrorMessage(undefined);
            }}
            errorMessage={errorMessage}
            editable={!loading}
            onSubmitEditing={() => {
              Keyboard.dismiss();
              handleConfirmOutput();
            }}
            IconLeft={MaterialCommunityIcons}
            iconLeftName="package-minus"
          />

          <Button
            title="Registrar Saída"
            iconName="remove-circle-outline"
            loading={loading}
            disabled={!selectedProduct}
            onPress={handleConfirmOutput}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}