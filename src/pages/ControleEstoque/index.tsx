import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useEstoque } from '../../context/EstoqueContext';
import { ProductCard } from '../../components/ProductCard';
import { LogoutButton } from '../../components/LogoutButton';
import { styles } from './styles';

type FilterOption = 'todos' | 'disponivel' | 'alerta';

export default function ControleEstoque() {
  const { products, getProductStatus, totalItemsCount, lowStockCount } = useEstoque();
  const [filter, setFilter] = useState<FilterOption>('todos');

  const filteredProducts = products.filter((item) => {
    const status = getProductStatus(item.quantity, item.minStock);
    if (filter === 'disponivel') return status === 'disponivel';
    if (filter === 'alerta') return status === 'baixo' || status === 'esgotado';
    return true;
  });

  return (
    <View style={styles.container}>
      {/* Cabeçalho da Banca */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <MaterialCommunityIcons
            name="storefront-outline"
            size={32}
            color={styles.primaryIcon.color}
          />
          <View>
            <Text style={styles.headerTitle}>Estoque da Banca</Text>
            <Text style={styles.headerSubtitle}>
              Acompanhamento em tempo real
            </Text>
          </View>
          <LogoutButton />
        </View>

        {/* Cards Resumo do Inventário */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{totalItemsCount}</Text>
            <Text style={styles.summaryLabel}>Itens na Banca</Text>
          </View>

          <View style={[styles.summaryCard, styles.summaryCardAlert]}>
            <Text style={[styles.summaryNumber, styles.summaryNumberAlert]}>
              {lowStockCount}
            </Text>
            <Text style={styles.summaryLabel}>Atenção / Repor</Text>
          </View>
        </View>

        {/* Filtros Rápidos */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterBtn, filter === 'todos' && styles.filterBtnActive]}
            onPress={() => setFilter('todos')}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'todos' && styles.filterTextActive,
              ]}
            >
              Todos ({products.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterBtn,
              filter === 'disponivel' && styles.filterBtnActive,
            ]}
            onPress={() => setFilter('disponivel')}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'disponivel' && styles.filterTextActive,
              ]}
            >
              Em Estoque
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterBtn, filter === 'alerta' && styles.filterBtnAlert]}
            onPress={() => setFilter('alerta')}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'alerta' && styles.filterTextAlert,
              ]}
            >
              Baixo / Esgotado
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Lista Reativa de Produtos */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            status={getProductStatus(item.quantity, item.minStock)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <MaterialCommunityIcons
              name="basket-off-outline"
              size={48}
              color={styles.mutedIcon.color}
            />
            <Text style={styles.emptyTitle}>Nenhum produto encontrado</Text>
            <Text style={styles.emptySubtitle}>
              Cadastre novos itens na aba "Cadastrar" ou altere o filtro acima.
            </Text>
          </View>
        }
      />
    </View>
  );
}