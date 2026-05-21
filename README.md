HENRIQUE RAFAEL 
RM - 553945


# CP Mobile 3 — Formulários Dinâmicos com React Native

## Descrição

Aplicação mobile desenvolvida com **React Native + TypeScript + Expo SDK 55** que gera formulários dinamicamente a partir de uma estrutura JSON, simulando cenários reais de desenvolvimento profissional.

## Tecnologias Utilizadas

| Tecnologia | Versão |
|---|---|
| Expo SDK | ~55.0.25 |
| React | 19.2.0 |
| React Native | 0.83.6 |
| TypeScript | ~5.9.2 |
| AsyncStorage | ^2.1.2 |
| @react-native-picker/picker | ^2.9.0 |
| @react-native-community/datetimepicker | ^8.2.0 |

## Plataformas Suportadas

- Android
- iOS
- Web

## Como Executar

### Pré-requisitos

- Node.js >= 18
- npm ou yarn
- Expo Go (dispositivo físico) ou emulador Android/iOS

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npx expo start

# Android
npx expo start --android

# iOS
npx expo start --ios

# Web
npx expo start --web
```

## Funcionalidades

### Geração Dinâmica de Formulários

O formulário é gerado automaticamente a partir do arquivo `src/data/formConfig.json`. Basta alterar o JSON para criar novos campos sem modificar código.

### Tipos de Campos Suportados

| Tipo | Descrição |
|---|---|
| `text` | Campo de texto simples |
| `email` | Campo de e-mail com validação |
| `password` | Campo de senha oculto |
| `number` | Campo numérico |
| `multiline` | Área de texto multilinha |
| `select` | Lista suspensa (dropdown) |
| `radio` | Botões de seleção única |
| `checkbox` | Caixas de seleção múltipla |
| `switch` | Alternador liga/desliga |
| `date` | Seletor de data nativo |

### Outras Funcionalidades

- Validação de campos obrigatórios e formatos (email, senha, número)
- Persistência de dados com AsyncStorage (dados são recuperados ao reabrir o app)
- Tela de resultado com todos os dados submetidos
- Limpeza completa dos dados com confirmação

## Estrutura de Pastas

```
cp-mobile-3/
├── App.tsx                     # Ponto de entrada, gerencia navegação
├── app.json                    # Configuração Expo
├── package.json
├── tsconfig.json
├── babel.config.js
└── src/
    ├── types/
    │   └── form.ts             # Tipos TypeScript do formulário
    ├── data/
    │   └── formConfig.json     # Configuração JSON dos campos
    ├── utils/
    │   └── validators.ts       # Validações e formatações
    ├── services/
    │   └── storageService.ts   # AsyncStorage (salvar/carregar/limpar)
    ├── hooks/
    │   └── useForm.ts          # Hook central do formulário
    ├── components/
    │   ├── FormField.tsx       # Dispatcher de campos
    │   └── fields/
    │       ├── TextField.tsx
    │       ├── SelectField.tsx
    │       ├── RadioField.tsx
    │       ├── CheckboxField.tsx
    │       ├── SwitchField.tsx
    │       └── DateField.tsx
    └── screens/
        ├── FormScreen.tsx      # Tela do formulário
        └── ResultScreen.tsx    # Tela de resultados
```

## Contribuidores

| Nome | RM |
|---|---|
| Henrique Rafaell | RM — |

> **Entrega:** Link do repositório GitHub enviado ao professor Anderson da Silva Nascimento via Microsoft Teams até 20/05/2026.
