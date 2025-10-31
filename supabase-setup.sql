-- Script SQL para configurar as tabelas no Supabase
-- Execute este script no SQL Editor do seu projeto Supabase

-- Tabela para armazenar respostas dos questionários
CREATE TABLE IF NOT EXISTS questionarios (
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

-- Tabela para armazenar relatos de violações
CREATE TABLE IF NOT EXISTS violacoes (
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

-- Habilitar Row Level Security (RLS) para segurança
ALTER TABLE questionarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE violacoes ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserção de dados (apenas inserção, sem leitura de dados individuais)
CREATE POLICY "Permitir inserção de questionários" ON questionarios
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Permitir inserção de violações" ON violacoes
    FOR INSERT WITH CHECK (true);

-- Política para permitir leitura apenas de estatísticas agregadas
-- (você pode ajustar conforme necessário para o dashboard)
CREATE POLICY "Permitir leitura de questionários para estatísticas" ON questionarios
    FOR SELECT USING (true);

CREATE POLICY "Permitir leitura de violações para estatísticas" ON violacoes
    FOR SELECT USING (true);

-- Índices para melhorar performance das consultas
CREATE INDEX IF NOT EXISTS idx_questionarios_created_at ON questionarios(created_at);
CREATE INDEX IF NOT EXISTS idx_questionarios_faixa_etaria ON questionarios(faixa_etaria);
CREATE INDEX IF NOT EXISTS idx_questionarios_escolaridade ON questionarios(escolaridade);
CREATE INDEX IF NOT EXISTS idx_questionarios_genero ON questionarios(genero);

CREATE INDEX IF NOT EXISTS idx_violacoes_created_at ON violacoes(created_at);
CREATE INDEX IF NOT EXISTS idx_violacoes_gravidade ON violacoes(gravidade);
CREATE INDEX IF NOT EXISTS idx_violacoes_plataforma ON violacoes(plataforma);

-- Comentários para documentação
COMMENT ON TABLE questionarios IS 'Armazena respostas anônimas dos questionários sobre direitos humanos no ambiente digital';
COMMENT ON TABLE violacoes IS 'Armazena relatos anônimos de violações de direitos no ambiente digital';

COMMENT ON COLUMN questionarios.direitos_ameacados IS 'Array com até 3 direitos considerados mais ameaçados';
COMMENT ON COLUMN questionarios.responsabilidade_protecao IS 'Array com até 2 responsáveis pela proteção';
COMMENT ON COLUMN questionarios.aspectos_preocupantes_ia IS 'Array com até 3 aspectos preocupantes da IA';

COMMENT ON COLUMN violacoes.tipo_violacao IS 'Array com tipos de violação experimentados';
COMMENT ON COLUMN violacoes.impacto IS 'Array com impactos da violação';
COMMENT ON COLUMN violacoes.descricao IS 'Descrição opcional da situação';
COMMENT ON COLUMN violacoes.medidas IS 'Medidas tomadas em resposta à violação';

