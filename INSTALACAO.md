# Guia Completo de Instalação - Direitos Digitais

Este guia fornece instruções passo a passo para instalar e configurar o projeto "Direitos Digitais" em diferentes ambientes.

## Índice

1. [Pré-requisitos](#pré-requisitos)
2. [Instalação Local](#instalação-local)
3. [Configuração do Supabase](#configuração-do-supabase)
4. [Configuração de Ambiente](#configuração-de-ambiente)
5. [Execução da Aplicação](#execução-da-aplicação)
6. [Verificação da Instalação](#verificação-da-instalação)
7. [Troubleshooting](#troubleshooting)
8. [Deploy em Produção](#deploy-em-produção)

## Pré-requisitos

### Software Necessário

#### Node.js (Obrigatório)
- **Versão**: 18.0.0 ou superior
- **Download**: [nodejs.org](https://nodejs.org/)
- **Verificação**: Execute `node --version` no terminal

#### Gerenciador de Pacotes
Escolha uma das opções:

**pnpm (Recomendado)**
```bash
npm install -g pnpm
```

**npm (Incluído com Node.js)**
```bash
# Já vem instalado com Node.js
npm --version
```

**yarn (Alternativa)**
```bash
npm install -g yarn
```

#### Git (Recomendado)
- **Download**: [git-scm.com](https://git-scm.com/)
- **Verificação**: Execute `git --version` no terminal

### Contas Necessárias

#### Supabase (Obrigatório)
- Crie uma conta gratuita em [supabase.com](https://supabase.com)
- Limite gratuito: 500MB de banco de dados, 2GB de transferência

## Instalação Local

### Método 1: Clone via Git (Recomendado)

```bash
# Clone o repositório
git clone <URL_DO_REPOSITORIO>

# Entre no diretório
cd direitos-digitais

# Instale as dependências
pnpm install
# ou
npm install
```

### Método 2: Download Manual

1. Baixe o arquivo ZIP do projeto
2. Extraia para uma pasta de sua escolha
3. Abra o terminal na pasta extraída
4. Execute:
```bash
pnpm install
# ou
npm install
```

### Verificação da Instalação

Após a instalação das dependências, verifique se tudo está correto:

```bash
# Verificar se as dependências foram instaladas
ls node_modules

# Verificar scripts disponíveis
pnpm run
# ou
npm run
```

## Configuração do Supabase

### Passo 1: Criar Projeto

1. **Acesse o Supabase**
   - Vá para [supabase.com](https://supabase.com)
   - Clique em "Start your project"
   - Faça login ou crie uma conta

2. **Criar Novo Projeto**
   - Clique em "New Project"
   - Selecione ou crie uma organização
   - Preencha os dados:
     - **Name**: `direitos-digitais`
     - **Database Password**: Crie uma senha forte (anote!)
     - **Region**: Escolha a região mais próxima
   - Clique em "Create new project"

3. **Aguardar Criação**
   - O processo pode levar 2-5 minutos
   - Você receberá um email quando estiver pronto

### Passo 2: Configurar Banco de Dados

1. **Acessar SQL Editor**
   - No painel do Supabase, clique em "SQL Editor"
   - Clique em "New query"

2. **Executar Script de Configuração**
   - Abra o arquivo `supabase-setup.sql` do projeto
   - Copie todo o conteúdo
   - Cole no SQL Editor do Supabase
   - Clique em "Run" (ou Ctrl+Enter)

3. **Verificar Criação das Tabelas**
   - Vá para "Table Editor"
   - Você deve ver as tabelas:
     - `questionarios`
     - `violacoes`

### Passo 3: Obter Credenciais

1. **Acessar Configurações da API**
   - No painel do Supabase, vá para "Settings"
   - Clique em "API"

2. **Copiar Credenciais**
   - **Project URL**: `https://seu-projeto-id.supabase.co`
   - **anon public key**: Chave longa começando com `eyJ...`

⚠️ **Importante**: Mantenha essas credenciais seguras!

## Configuração de Ambiente

### Passo 1: Criar Arquivo de Ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env
```

### Passo 2: Editar Variáveis

Abra o arquivo `.env` em um editor de texto e substitua os valores:

```env
# Substitua pelos valores do seu projeto Supabase
REACT_APP_SUPABASE_URL=https://seu-projeto-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=sua-chave-anonima-muito-longa-aqui
```

### Exemplo Completo

```env
REACT_APP_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0MjUwNzI0MCwiZXhwIjoxOTU4MDgzMjQwfQ.exemplo-de-chave-muito-longa
```

## Execução da Aplicação

### Desenvolvimento Local

```bash
# Iniciar servidor de desenvolvimento
pnpm run dev
# ou
npm run dev
```

### Acesso à Aplicação

- **URL Local**: `http://localhost:5173`
- **Acesso Externo**: `pnpm run dev --host` (para acessar de outros dispositivos na rede)

### Verificação de Funcionamento

1. **Página Inicial**: Deve carregar com conteúdo educacional
2. **Navegação**: Teste todos os links do menu
3. **Questionário**: Tente preencher e enviar
4. **Dashboard**: Deve mostrar gráficos (mesmo com dados de exemplo)

## Verificação da Instalação

### Checklist de Verificação

- [ ] Node.js instalado (versão 18+)
- [ ] Dependências instaladas sem erros
- [ ] Projeto Supabase criado
- [ ] Tabelas criadas no banco
- [ ] Arquivo `.env` configurado
- [ ] Aplicação iniciando sem erros
- [ ] Todas as páginas carregando
- [ ] Formulários funcionando

### Comandos de Teste

```bash
# Verificar versões
node --version
pnpm --version

# Verificar dependências
pnpm list

# Testar build
pnpm run build

# Verificar lint
pnpm run lint
```

## Troubleshooting

### Problemas Comuns

#### 1. Erro: "Module not found"

**Causa**: Dependências não instaladas corretamente

**Solução**:
```bash
# Limpar cache e reinstalar
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

#### 2. Erro: "Supabase connection failed"

**Causa**: Configuração incorreta do Supabase

**Verificações**:
- [ ] URL do projeto está correta
- [ ] Chave anônima está correta
- [ ] Projeto Supabase está ativo
- [ ] Tabelas foram criadas

**Solução**:
```bash
# Verificar variáveis de ambiente
cat .env

# Testar conexão (no console do navegador)
console.log(process.env.REACT_APP_SUPABASE_URL)
```

#### 3. Erro: "Port 5173 is already in use"

**Causa**: Porta já está sendo usada

**Solução**:
```bash
# Usar porta diferente
pnpm run dev --port 3000

# Ou matar processo na porta
lsof -ti:5173 | xargs kill -9
```

#### 4. Erro de Permissão (Linux/Mac)

**Causa**: Permissões insuficientes

**Solução**:
```bash
# Corrigir permissões
sudo chown -R $USER:$USER .
chmod -R 755 .
```

#### 5. Erro: "Cannot resolve dependency"

**Causa**: Conflito de versões

**Solução**:
```bash
# Forçar resolução
pnpm install --force

# Ou usar npm
rm pnpm-lock.yaml
npm install
```

### Logs de Debug

Para debug avançado, ative logs detalhados:

```bash
# Modo debug
DEBUG=* pnpm run dev

# Logs do Vite
pnpm run dev --debug
```

## Deploy em Produção

### Preparação para Deploy

1. **Build de Produção**
```bash
pnpm run build
```

2. **Testar Build Localmente**
```bash
pnpm run preview
```

### Opções de Deploy

#### Vercel (Recomendado)

1. **Conectar Repositório**
   - Faça push para GitHub
   - Conecte no Vercel
   - Import do repositório

2. **Configurar Variáveis**
   - Adicione as variáveis de ambiente:
     - `REACT_APP_SUPABASE_URL`
     - `REACT_APP_SUPABASE_ANON_KEY`

3. **Deploy Automático**
   - Vercel fará deploy automaticamente

#### Netlify

1. **Build Manual**
```bash
pnpm run build
```

2. **Upload**
   - Arraste a pasta `dist` para Netlify
   - Configure variáveis de ambiente

#### Servidor Próprio

1. **Build**
```bash
pnpm run build
```

2. **Configurar Servidor Web**
```nginx
# Exemplo Nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /caminho/para/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Configurações de Produção

#### Variáveis de Ambiente

Para produção, configure:

```env
# Produção
REACT_APP_SUPABASE_URL=https://seu-projeto.supabase.co
REACT_APP_SUPABASE_ANON_KEY=sua-chave-de-producao
NODE_ENV=production
```

#### Otimizações

1. **Compressão**
   - Habilite gzip no servidor
   - Use CDN se possível

2. **Cache**
   - Configure cache para assets estáticos
   - Use service workers se necessário

3. **Monitoramento**
   - Configure analytics
   - Monitore erros em produção

## Suporte e Ajuda

### Recursos Úteis

- **Documentação React**: [reactjs.org](https://reactjs.org)
- **Documentação Supabase**: [supabase.com/docs](https://supabase.com/docs)
- **Documentação Vite**: [vitejs.dev](https://vitejs.dev)

### Comunidade

- **GitHub Issues**: Para reportar bugs
- **Discussions**: Para dúvidas gerais
- **Discord/Slack**: Para chat em tempo real

### Contato

Para suporte direto:
- Email: [seu-email@exemplo.com]
- GitHub: [@seu-usuario]

---

**Última atualização**: Janeiro 2025
**Versão do guia**: 1.0

