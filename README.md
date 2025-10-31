# Direitos Digitais - Projeto Acadêmico

## 🌟 Visão Geral

O **Direitos Digitais** é um projeto acadêmico desenvolvido para promover a conscientização sobre direitos humanos no universo digital. Esta aplicação web oferece conteúdo educacional, questionário anônimo de pesquisa e dashboard dinâmico para visualização de dados coletados.

### 🎯 Objetivos do Projeto

- Educar sobre direitos humanos no ambiente digital
- Identificar principais ameaças e violações de direitos digitais
- Coletar dados anônimos para pesquisa acadêmica
- Promover conscientização e mudança social
- Contribuir para o desenvolvimento de políticas de proteção

### ✨ Funcionalidades Principais

1. **📚 Página Inicial Educacional**: Conteúdo sobre principais ameaças digitais
2. **📋 Questionário Anônimo**: Coleta de dados sobre experiências e percepções
3. **🚨 Relato de Violações**: Sistema opcional para reportar violações de direitos
4. **📊 Dashboard Dinâmico**: Visualização em tempo real dos dados coletados
5. **🎯 Integração com ODS 16**: Relacionamento com Objetivos de Desenvolvimento Sustentável

## 🛠 Tecnologias Utilizadas

### Frontend
- **React 19.1.0**: Biblioteca JavaScript para interfaces de usuário
- **Vite**: Ferramenta de build rápida e moderna
- **Tailwind CSS**: Framework CSS utilitário
- **shadcn/ui**: Componentes de interface pré-construídos
- **React Router DOM**: Roteamento para aplicações React
- **React Hook Form**: Gerenciamento de formulários
- **Zod**: Validação de esquemas TypeScript-first
- **Recharts**: Biblioteca de gráficos para React
- **Lucide React**: Ícones SVG para React

### Backend e Banco de Dados
- **Supabase**: Plataforma Backend-as-a-Service
- **PostgreSQL**: Banco de dados relacional (via Supabase)
- **Row Level Security (RLS)**: Segurança a nível de linha

### Ferramentas de Desenvolvimento
- **pnpm**: Gerenciador de pacotes eficiente
- **ESLint**: Linter para JavaScript/TypeScript
- **Git**: Controle de versão

## 🚀 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm (recomendado) ou npm
- Conta no Supabase (gratuita)

### Passo 1: Clone o Repositório

```bash
git clone https://github.com/seu-usuario/direitos-digitais.git
cd direitos-digitais
```

### Passo 2: Instale as Dependências

```bash
pnpm install
# ou
npm install
```

### Passo 3: Configuração do Supabase

#### 3.1 Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Faça login ou crie uma conta gratuita
3. Clique em "New Project"
4. Escolha uma organização ou crie uma nova
5. Defina:
   - **Name**: direitos-digitais
   - **Database Password**: Crie uma senha segura
   - **Region**: Escolha a região mais próxima
6. Clique em "Create new project"
7. Aguarde a criação do projeto (pode levar alguns minutos)

#### 3.2 Configurar o Banco de Dados

1. No painel do Supabase, vá para "SQL Editor"
2. Clique em "New query"
3. Copie e cole o conteúdo do arquivo [`supabase-setup.sql`](supabase-setup.sql)
4. Execute o script clicando em "Run"

#### 3.3 Obter Credenciais

1. No painel do Supabase, vá para "Settings" > "API"
2. Copie:
   - **Project URL**
   - **anon public key**

#### 3.4 Configurar Variáveis de Ambiente

1. Copie o arquivo [`.env.example`](.env.example) para `.env`:
```bash
cp .env.example .env
```

2. Edite o arquivo `.env` com suas credenciais:
```env
REACT_APP_SUPABASE_URL=https://seu-projeto-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
```

### Passo 4: Executar a Aplicação

```bash
pnpm run dev
# ou
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 📖 Documentação Adicional

- **📋 [Guia de Instalação Completo](INSTALACAO.md)**: Instruções detalhadas de setup
- **🗄️ [Configuração do Supabase](CONFIGURACAO_SUPABASE.md)**: Guia específico do banco de dados
- **🎯 [Entrega Final](ENTREGA_FINAL.md)**: Relatório completo do projeto

## 🗃 Estrutura do Banco de Dados

### Tabela: questionarios

Armazena respostas anônimas dos questionários sobre direitos humanos no ambiente digital.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | BIGSERIAL | Identificador único (chave primária) |
| faixa_etaria | TEXT | Faixa etária do participante |
| escolaridade | TEXT | Nível de escolaridade |
| genero | TEXT | Gênero declarado |
| conhecimento_direitos_humanos | TEXT | Autoavaliação do conhecimento sobre DH |
| direitos_ameacados | TEXT[] | Array com direitos considerados ameaçados |
| experiencia_negativa | TEXT | Se teve experiência negativa |
| created_at | TIMESTAMP | Data e hora de criação |

### Tabela: violacoes

Armazena relatos anônimos de violações de direitos no ambiente digital.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | BIGSERIAL | Identificador único (chave primária) |
| tipo_violacao | TEXT[] | Tipos de violação experimentados |
| gravidade | TEXT | Gravidade da violação |
| plataforma | TEXT | Plataforma onde ocorreu |
| descricao | TEXT | Descrição opcional da situação |
| created_at | TIMESTAMP | Data e hora de criação |

## 🔒 Segurança e Privacidade

### Anonimato Garantido

- **Nenhum dado identificável**: O sistema não coleta informações que possam identificar participantes
- **Sem rastreamento**: Não há cookies de rastreamento ou analytics invasivos
- **Dados agregados**: Dashboard mostra apenas estatísticas agregadas

### Segurança do Banco de Dados

- **Row Level Security (RLS)**: Habilitado em todas as tabelas
- **Políticas de acesso**: Apenas inserção e leitura agregada permitidas
- **Criptografia**: Dados criptografados em trânsito e em repouso (Supabase)

## 📜 Scripts Disponíveis

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm run dev

# Iniciar com host exposto (para acesso externo)
pnpm run dev --host
```

### Build e Deploy

```bash
# Criar build de produção
pnpm run build

# Visualizar build localmente
pnpm run preview
```

### Linting

```bash
# Executar ESLint
pnpm run lint
```

## 🚀 Deploy

### Opção 1: Vercel (Recomendado)

1. Faça push do código para GitHub
2. Conecte o repositório no Vercel
3. Configure as variáveis de ambiente:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
4. Deploy automático

### Opção 2: Netlify

1. Faça build local: `pnpm run build`
2. Faça upload da pasta `dist` no Netlify
3. Configure as variáveis de ambiente

## 🤝 Contribuição

### Como Contribuir

1. Faça fork do projeto
2. Crie uma branch para sua feature: `git checkout -b feature/nova-funcionalidade`
3. Commit suas mudanças: `git commit -m 'Adiciona nova funcionalidade'`
4. Push para a branch: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

### Diretrizes

- Mantenha o código limpo e bem documentado
- Siga as convenções de nomenclatura existentes
- Teste suas mudanças antes de submeter
- Atualize a documentação quando necessário

## 🛠 Troubleshooting

### Problemas Comuns

#### Erro de Conexão com Supabase

**Sintoma**: Erro ao carregar dados no dashboard

**Solução**:
1. Verifique as variáveis de ambiente no arquivo `.env`
2. Confirme se o projeto Supabase está ativo
3. Verifique se as tabelas foram criadas corretamente

#### Erro de Build

**Sintoma**: Falha ao executar `pnpm run build`

**Solução**:
1. Limpe o cache: `pnpm store prune`
2. Reinstale dependências: `rm -rf node_modules && pnpm install`
3. Verifique se todas as variáveis de ambiente estão definidas

## 📈 Roadmap

### Versão Atual (1.0)
- ✅ Interface responsiva
- ✅ Questionário completo
- ✅ Dashboard básico
- ✅ Integração Supabase
- ✅ Relato de violações

### Próximas Versões

#### Versão 1.1
- [ ] Filtros avançados no dashboard
- [ ] Exportação de dados (CSV/PDF)
- [ ] Gráficos temporais
- [ ] Comparações regionais

#### Versão 2.0
- [ ] Aplicativo móvel (React Native)
- [ ] Inteligência artificial para análise
- [ ] Multilíngue
- [ ] Gamificação

## 📄 Licença

Este projeto é desenvolvido para fins acadêmicos e está disponível sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato e Suporte

Para dúvidas, sugestões ou suporte:

- **GitHub Issues**: [Reportar problemas](https://github.com/tielmuzi/Direitos-Digitais-APP/issues)
- **Email**: tielmuzimartins@gmail.com
- **Documentação**: Consulte os arquivos MD do projeto

## 🙏 Agradecimentos

- **Supabase**: Pela plataforma backend gratuita e robusta
- **React Team**: Pela excelente biblioteca de interface
- **shadcn/ui**: Pelos componentes de interface elegantes
- **Recharts**: Pela biblioteca de gráficos intuitiva
- **Comunidade Open Source**: Por todas as ferramentas utilizadas

---

**Projeto Acadêmico sobre Direitos Humanos e o Universo Digital**  
**Desenvolvido por**: Salatiel Muzi Martins - Curso Ciência da Computação (UNIG)  
**© 2025 - Todos os direitos reservados**

