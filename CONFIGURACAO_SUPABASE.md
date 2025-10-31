# Configuração Completa do Supabase - Direitos Digitais

Este guia detalha como configurar o Supabase para o projeto "Direitos Digitais", incluindo criação do projeto, configuração do banco de dados, segurança e otimizações.

## Índice

1. [Visão Geral do Supabase](#visão-geral-do-supabase)
2. [Criação do Projeto](#criação-do-projeto)
3. [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
4. [Configuração de Segurança](#configuração-de-segurança)
5. [Integração com a Aplicação](#integração-com-a-aplicação)
6. [Monitoramento e Logs](#monitoramento-e-logs)
7. [Backup e Recuperação](#backup-e-recuperação)
8. [Otimizações de Performance](#otimizações-de-performance)
9. [Troubleshooting](#troubleshooting)

## Visão Geral do Supabase

### O que é o Supabase

O Supabase é uma plataforma Backend-as-a-Service (BaaS) que oferece:
- Banco de dados PostgreSQL gerenciado
- APIs REST e GraphQL automáticas
- Autenticação e autorização
- Storage de arquivos
- Funções serverless
- Dashboard administrativo

### Por que Usar o Supabase

Para o projeto "Direitos Digitais", o Supabase oferece:
- **Gratuito**: Plano gratuito generoso para projetos acadêmicos
- **Segurança**: Row Level Security (RLS) nativo
- **Escalabilidade**: Cresce conforme a necessidade
- **Facilidade**: Setup rápido e intuitivo
- **Conformidade**: GDPR e SOC2 compliant

### Limites do Plano Gratuito

- **Banco de dados**: 500MB
- **Transferência**: 2GB/mês
- **Usuários ativos**: 50.000/mês
- **Requests**: 500.000/mês
- **Storage**: 1GB

## Criação do Projeto

### Passo 1: Criar Conta

1. **Acesse o Supabase**
   - Vá para [supabase.com](https://supabase.com)
   - Clique em "Start your project"

2. **Criar Conta**
   - Use GitHub (recomendado) ou email
   - Confirme o email se necessário

3. **Verificar Conta**
   - Complete o processo de verificação
   - Aceite os termos de uso

### Passo 2: Criar Organização

1. **Nova Organização**
   - Nome: "Direitos Digitais" ou similar
   - Tipo: Personal (para projetos acadêmicos)

2. **Configurações Iniciais**
   - Região: Escolha a mais próxima
   - Plano: Free (suficiente para o projeto)

### Passo 3: Criar Projeto

1. **Novo Projeto**
   - Clique em "New Project"
   - Selecione a organização criada

2. **Configurações do Projeto**
   ```
   Name: direitos-digitais
   Database Password: [senha-forte-aqui]
   Region: South America (São Paulo) - ou mais próxima
   ```

3. **Senha do Banco**
   - Use uma senha forte (mínimo 12 caracteres)
   - Inclua letras, números e símbolos
   - **IMPORTANTE**: Anote a senha em local seguro

4. **Criar Projeto**
   - Clique em "Create new project"
   - Aguarde 2-5 minutos para criação

### Verificação da Criação

Após a criação, você deve ver:
- Dashboard do projeto
- URL única do projeto
- Status "Active"
- Seções: Database, Auth, Storage, etc.

## Configuração do Banco de Dados

### Estrutura das Tabelas

O projeto utiliza duas tabelas principais:

#### Tabela: questionarios
Armazena respostas anônimas dos questionários

#### Tabela: violacoes
Armazena relatos anônimos de violações

### Passo 1: Executar Script SQL

1. **Acessar SQL Editor**
   - No dashboard, clique em "SQL Editor"
   - Clique em "New query"

2. **Copiar Script**
   - Abra o arquivo `supabase-setup.sql` do projeto
   - Copie todo o conteúdo

3. **Executar Script**
   - Cole no SQL Editor
   - Clique em "Run" ou pressione Ctrl+Enter
   - Aguarde confirmação de sucesso

### Passo 2: Verificar Tabelas

1. **Table Editor**
   - Vá para "Table Editor"
   - Verifique se as tabelas foram criadas:
     - `questionarios`
     - `violacoes`

2. **Estrutura das Tabelas**
   - Clique em cada tabela
   - Verifique colunas e tipos
   - Confirme índices criados

### Detalhamento das Tabelas

#### Tabela: questionarios

```sql
CREATE TABLE questionarios (
    id BIGSERIAL PRIMARY KEY,
    faixa_etaria TEXT NOT NULL,
    escolaridade TEXT NOT NULL,
    genero TEXT NOT NULL,
    conhecimento_direitos_humanos TEXT NOT NULL,
    conhece_declaracao TEXT NOT NULL,
    direitos_digitais_fisicos TEXT NOT NULL,
    direitos_ameacados TEXT[] NOT NULL,
    preocupacao_dados TEXT NOT NULL,
    experiencia_negativa TEXT NOT NULL,
    educacao_suficiente TEXT NOT NULL,
    responsabilidade_protecao TEXT[] NOT NULL,
    regulamentacao_suficiente TEXT NOT NULL,
    preocupacao_ia TEXT NOT NULL,
    aspectos_preocupantes_ia TEXT[] NOT NULL,
    educacao_digital_suficiente TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Campos Importantes**:
- `direitos_ameacados`: Array com até 3 direitos
- `responsabilidade_protecao`: Array com até 2 responsáveis
- `aspectos_preocupantes_ia`: Array com até 3 aspectos
- `created_at`: Timestamp automático

#### Tabela: violacoes

```sql
CREATE TABLE violacoes (
    id BIGSERIAL PRIMARY KEY,
    tipo_violacao TEXT[] NOT NULL,
    gravidade TEXT NOT NULL,
    plataforma TEXT NOT NULL,
    frequencia TEXT NOT NULL,
    impacto TEXT[] NOT NULL,
    descricao TEXT,
    medidas TEXT,
    apoio TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Campos Importantes**:
- `tipo_violacao`: Array com tipos múltiplos
- `impacto`: Array com impactos múltiplos
- `descricao`: Campo opcional
- `medidas`: Campo opcional

## Configuração de Segurança

### Row Level Security (RLS)

O RLS é fundamental para garantir a segurança dos dados:

#### Habilitação do RLS

```sql
-- Habilitar RLS nas tabelas
ALTER TABLE questionarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE violacoes ENABLE ROW LEVEL SECURITY;
```

#### Políticas de Segurança

**Para Inserção (Permitir a todos)**:
```sql
CREATE POLICY "Permitir inserção de questionários" ON questionarios
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Permitir inserção de violações" ON violacoes
    FOR INSERT WITH CHECK (true);
```

**Para Leitura (Apenas estatísticas)**:
```sql
CREATE POLICY "Permitir leitura de questionários para estatísticas" ON questionarios
    FOR SELECT USING (true);

CREATE POLICY "Permitir leitura de violações para estatísticas" ON violacoes
    FOR SELECT USING (true);
```

### Configurações de API

1. **API Settings**
   - Vá para "Settings" > "API"
   - Verifique configurações:
     - **URL**: `https://seu-projeto.supabase.co`
     - **anon key**: Para uso público
     - **service_role key**: Para uso administrativo (não usar no frontend)

2. **CORS Configuration**
   - Por padrão, permite todas as origens
   - Para produção, configure domínios específicos

### Auditoria e Logs

1. **Habilitar Logs**
   - Vá para "Settings" > "Logs"
   - Configure retenção de logs
   - Monitore queries suspeitas

2. **Webhooks (Opcional)**
   - Configure webhooks para eventos importantes
   - Monitore inserções em massa
   - Alertas de segurança

## Integração com a Aplicação

### Configuração do Cliente

#### Instalação do SDK

```bash
pnpm add @supabase/supabase-js
```

#### Configuração Básica

```javascript
// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Operações Básicas

#### Inserir Dados

```javascript
// Inserir questionário
const { data, error } = await supabase
  .from('questionarios')
  .insert([{
    faixa_etaria: 'dados.faixaEtaria',
    escolaridade: 'dados.escolaridade',
    // ... outros campos
  }])
```

#### Consultar Dados

```javascript
// Buscar estatísticas
const { data, error } = await supabase
  .from('questionarios')
  .select('*')
```

#### Consultas Agregadas

```javascript
// Contar registros
const { count, error } = await supabase
  .from('questionarios')
  .select('*', { count: 'exact', head: true })
```

### Tratamento de Erros

```javascript
const handleSupabaseError = (error) => {
  console.error('Supabase Error:', error)
  
  // Diferentes tipos de erro
  switch (error.code) {
    case 'PGRST116':
      return 'Nenhum dado encontrado'
    case '23505':
      return 'Dados duplicados'
    default:
      return 'Erro interno do servidor'
  }
}
```

## Monitoramento e Logs

### Dashboard de Monitoramento

1. **Métricas Principais**
   - Vá para "Reports"
   - Monitore:
     - Requests por hora
     - Uso do banco de dados
     - Transferência de dados
     - Erros de API

2. **Alertas**
   - Configure alertas para:
     - Uso próximo ao limite
     - Muitos erros
     - Queries lentas

### Logs Detalhados

1. **API Logs**
   - Vá para "Logs" > "API"
   - Filtre por:
     - Status code
     - Método HTTP
     - Timestamp

2. **Database Logs**
   - Monitore queries SQL
   - Identifique gargalos
   - Otimize consultas lentas

### Métricas Importantes

- **Requests/minuto**: Não exceder limites
- **Tempo de resposta**: Manter abaixo de 500ms
- **Taxa de erro**: Manter abaixo de 1%
- **Uso do banco**: Monitorar crescimento

## Backup e Recuperação

### Backup Automático

O Supabase faz backup automático:
- **Frequência**: Diário
- **Retenção**: 7 dias (plano gratuito)
- **Localização**: Mesma região do projeto

### Backup Manual

1. **Via Dashboard**
   - Vá para "Settings" > "Database"
   - Clique em "Backup now"
   - Aguarde confirmação

2. **Via SQL**
   ```sql
   -- Exportar dados
   COPY questionarios TO '/tmp/questionarios.csv' DELIMITER ',' CSV HEADER;
   COPY violacoes TO '/tmp/violacoes.csv' DELIMITER ',' CSV HEADER;
   ```

### Recuperação de Dados

1. **Point-in-time Recovery**
   - Disponível apenas em planos pagos
   - Para plano gratuito, use backups diários

2. **Restauração Manual**
   ```sql
   -- Importar dados
   COPY questionarios FROM '/tmp/questionarios.csv' DELIMITER ',' CSV HEADER;
   ```

## Otimizações de Performance

### Índices

O script já cria índices importantes:

```sql
-- Índices para performance
CREATE INDEX idx_questionarios_created_at ON questionarios(created_at);
CREATE INDEX idx_questionarios_faixa_etaria ON questionarios(faixa_etaria);
CREATE INDEX idx_violacoes_created_at ON violacoes(created_at);
CREATE INDEX idx_violacoes_gravidade ON violacoes(gravidade);
```

### Consultas Otimizadas

#### Evitar SELECT *

```javascript
// ❌ Evitar
const { data } = await supabase
  .from('questionarios')
  .select('*')

// ✅ Preferir
const { data } = await supabase
  .from('questionarios')
  .select('faixa_etaria, genero, created_at')
```

#### Usar Agregações no Banco

```javascript
// ✅ Contar no banco
const { count } = await supabase
  .from('questionarios')
  .select('*', { count: 'exact', head: true })
  .eq('genero', 'Feminino')
```

### Cache de Dados

```javascript
// Implementar cache simples
const cache = new Map()

const getCachedData = async (key, fetchFunction) => {
  if (cache.has(key)) {
    return cache.get(key)
  }
  
  const data = await fetchFunction()
  cache.set(key, data)
  
  // Limpar cache após 5 minutos
  setTimeout(() => cache.delete(key), 5 * 60 * 1000)
  
  return data
}
```

## Troubleshooting

### Problemas Comuns

#### 1. Erro de Conexão

**Sintoma**: "Failed to fetch" ou timeout

**Verificações**:
- [ ] URL do projeto está correta
- [ ] Chave anônima está correta
- [ ] Projeto está ativo no Supabase
- [ ] Não há bloqueio de firewall

**Solução**:
```javascript
// Testar conexão
const testConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('questionarios')
      .select('count', { count: 'exact', head: true })
    
    if (error) throw error
    console.log('Conexão OK')
  } catch (error) {
    console.error('Erro de conexão:', error)
  }
}
```

#### 2. Erro de Permissão

**Sintoma**: "permission denied" ou "RLS policy violation"

**Verificações**:
- [ ] RLS está habilitado
- [ ] Políticas estão criadas
- [ ] Usando chave correta (anon vs service_role)

**Solução**:
```sql
-- Verificar políticas
SELECT * FROM pg_policies WHERE tablename = 'questionarios';

-- Recriar política se necessário
DROP POLICY IF EXISTS "Permitir inserção de questionários" ON questionarios;
CREATE POLICY "Permitir inserção de questionários" ON questionarios
    FOR INSERT WITH CHECK (true);
```

#### 3. Erro de Quota

**Sintoma**: "quota exceeded" ou "rate limit"

**Verificações**:
- [ ] Uso do banco de dados
- [ ] Requests por mês
- [ ] Transferência de dados

**Solução**:
- Otimizar consultas
- Implementar cache
- Considerar upgrade de plano

#### 4. Queries Lentas

**Sintoma**: Timeout ou resposta lenta

**Verificações**:
- [ ] Índices criados
- [ ] Consultas otimizadas
- [ ] Volume de dados

**Solução**:
```sql
-- Analisar query
EXPLAIN ANALYZE SELECT * FROM questionarios WHERE created_at > NOW() - INTERVAL '1 day';

-- Criar índice se necessário
CREATE INDEX IF NOT EXISTS idx_custom ON questionarios(campo_especifico);
```

### Logs de Debug

Para debug avançado:

```javascript
// Habilitar logs detalhados
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    debug: true
  },
  db: {
    schema: 'public'
  }
})

// Log de todas as requisições
supabase.auth.onAuthStateChange((event, session) => {
  console.log('Auth event:', event, session)
})
```

### Ferramentas de Debug

1. **Browser DevTools**
   - Network tab para requisições
   - Console para erros JavaScript

2. **Supabase Dashboard**
   - Logs em tempo real
   - Métricas de performance

3. **PostgreSQL Tools**
   - pgAdmin para queries avançadas
   - psql para linha de comando

## Migração e Versionamento

### Schema Migrations

Para mudanças futuras no banco:

```sql
-- Exemplo de migração
ALTER TABLE questionarios ADD COLUMN nova_coluna TEXT;

-- Sempre com rollback
-- ALTER TABLE questionarios DROP COLUMN nova_coluna;
```

### Versionamento de Dados

```sql
-- Adicionar versão aos dados
ALTER TABLE questionarios ADD COLUMN schema_version INTEGER DEFAULT 1;
```

### Backup Antes de Mudanças

```bash
# Sempre fazer backup antes de migrations
pg_dump -h db.seu-projeto.supabase.co -U postgres -d postgres > backup.sql
```

## Considerações de Produção

### Segurança Avançada

1. **Configurar CORS**
   ```javascript
   // Apenas para domínios específicos
   const corsOrigins = ['https://seu-dominio.com']
   ```

2. **Rate Limiting**
   - Implementar no frontend
   - Configurar no Supabase (planos pagos)

3. **Monitoramento**
   - Alertas de segurança
   - Logs de auditoria

### Escalabilidade

1. **Otimização de Queries**
   - Usar índices apropriados
   - Evitar N+1 queries
   - Implementar paginação

2. **Cache Strategy**
   - Cache de dados estáticos
   - Invalidação inteligente
   - CDN para assets

3. **Monitoring**
   - APM tools
   - Error tracking
   - Performance metrics

---

**Última atualização**: Janeiro 2025
**Versão**: 1.0

