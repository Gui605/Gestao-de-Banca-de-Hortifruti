import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Product, StockStatus } from '../../@types';
import { styles } from './styles';

interface ProductCardProps {
  product: Product;
  status: StockStatus;
}

export function ProductCard({ product, status }: ProductCardProps) {
  const statusConfig = {
    disponivel: {
      label: 'Em Estoque',
      badgeStyle: styles.statusAvailable,
      textStyle: styles.statusAvailableText,
      borderStyle: styles.cardAvailable,
      icon: 'check-circle-outline' as const,
    },
    baixo: {
      label: 'Estoque Baixo',
      badgeStyle: styles.statusLow,
      textStyle: styles.statusLowText,
      borderStyle: styles.cardLow,
      icon: 'alert-outline' as const,
    },
    esgotado: {
      label: 'Esgotado',
      badgeStyle: styles.statusEmpty,
      textStyle: styles.statusEmptyText,
      borderStyle: styles.cardEmpty,
      icon: 'close-circle-outline' as const,
    },
  };

  const currentStatus = statusConfig[status];
  const formattedPrice = product.price.toFixed(2).replace('.', ',');

  return (
    <View style={[styles.card, currentStatus.borderStyle]}>
      <View style={styles.headerRow}>
        <Text style={styles.productName} numberOfLines={1}>
          {product.name}
        </Text>

        <View
          style={[styles.statusBadge, currentStatus.badgeStyle]}
        >
          <MaterialCommunityIcons
            name={currentStatus.icon}
            size={14}
            color={currentStatus.textStyle.color}
          />
          <Text
            style={[styles.statusText, currentStatus.textStyle]}
          >
            {currentStatus.label}
          </Text>
        </View>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.infoBlock}>
          <Text style={styles.infoLabel}>Preço Unitário</Text>
          <Text style={styles.priceValue}>
            R$ {formattedPrice} <Text style={styles.unitText}>/ {product.unit}</Text>
          </Text>
        </View>

        <View style={styles.infoBlockRight}>
          <Text style={styles.infoLabel}>Saldo Atual</Text>
          <Text
            style={[
              styles.quantityValue,
              status === 'esgotado' && styles.quantityEmpty,
              status === 'baixo' && styles.quantityLow,
            ]}
          >
            {product.quantity} {product.unit}
          </Text>
        </View>
      </View>
    </View>
  );
}