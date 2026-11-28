const colors = {
  // 30% VERDE — Crescimento, Frescor e Sustentabilidade
  primary: '#228B22',        // Verde-folha vibrante (ações principais, preços, aba ativa)
  primaryDark: '#1A4314',    // Verde-mata profundo (títulos de destaque, contraste alto)
  primaryOlive: '#556B2F',   // Verde-oliva (ícones secundários e selos naturais)
  primaryMuted: '#5A6F46',   
  primaryLight: '#E6F2E6',   // Fundo suave para badges "Em Estoque" e seleções

  // 10% AMARELO E LARANJA — Sol, Colheita e Vitalidade
  secondary: '#FFA500',      
  secondaryGold: '#DAA520',
  secondarySun: '#FFD700',
  secondaryLight: '#FFF6E0',

  // 60% MARROM E BEGE — Tradição, Madeira e Rusticidade do Agro
  earthDark: '#5D3519',      // Marrom-terra / madeira escura (textos principais e títulos)
  earthMedium: '#7A5236',    // Marrom-canela (subtítulos e rótulos)
  border: '#D2B48C',         // Bege-madeira / juta (bordas de cards, inputs e divisórias)
  bgWarm: '#DFD5C3',         // Bege-palha (destaques de base rústica)
  bgScreen: '#F7F4EF',       // Off-white / creme natural (fundo geral das telas)
  surface: '#FFFFFF',        // Branco puro (superfície limpa dos cards e campos de texto)

  // Feedback e Retrocompatibilidade
  success: '#228B22',
  warning: '#DAA520',
  danger: '#B83227',         // Vermelho-terracota / tomate maduro (esgotado e erros)
  dangerLight: '#FDECEA',
  red: '#B83227',
  blueLigth: '#5D3519',
  gray: '#8C7B70',
  lightGray: '#E8E2D9',
  white: '#FFFFFF',
  blackTransparent: 'rgba(93, 53, 25, 0.45)',
};

export const themas = { Colors: colors };

export const theme = {
  Colors: {
    ...colors,
  },
  Typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20,
      xl: 26,
    },
  },
  Spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  BorderRadius: {
    sm: 6,
    md: 10,
    lg: 16,
    round: 999,
  },
} as const;