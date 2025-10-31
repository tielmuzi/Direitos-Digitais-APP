import { supabase } from '../lib/supabase'

export const questionarioService = {
  // Salvar questionário
  async salvarQuestionario(dados) {
    try {
      const { data, error } = await supabase
        .from('questionarios')
        .insert([{
          faixa_etaria: dados.faixaEtaria,
          escolaridade: dados.escolaridade,
          genero: dados.genero,
          conhecimento_direitos_humanos: dados.conhecimentoDireitosHumanos,
          conhece_declaracao: dados.conheceDeclaracao,
          direitos_digitais_fisicos: dados.direitosDigitaisFisicos,
          direitos_ameacados: dados.direitosAmeacados,
          preocupacao_dados: dados.preocupacaoDados,
          experiencia_negativa: dados.experienciaNegativa,
          educacao_suficiente: dados.educacaoSuficiente,
          responsabilidade_protecao: dados.responsabilidadeProtecao,
          regulamentacao_suficiente: dados.regulamentacaoSuficiente,
          preocupacao_ia: dados.preocupacaoIA,
          aspectos_preocupantes_ia: dados.aspectosPreocupantesIA,
          educacao_digital_suficiente: dados.educacaoDigitalSuficiente,
          created_at: new Date().toISOString()
        }])

      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Erro ao salvar questionário:', error)
      return { success: false, error: error.message }
    }
  },

  // Obter estatísticas dos questionários
  async obterEstatisticas() {
    try {
      const { data, error } = await supabase
        .from('questionarios')
        .select('*')

      if (error) throw error

      // Processar dados para estatísticas
      const total = data.length
      const estatisticas = {
        total,
        faixaEtaria: this.contarOcorrencias(data, 'faixa_etaria'),
        escolaridade: this.contarOcorrencias(data, 'escolaridade'),
        genero: this.contarOcorrencias(data, 'genero'),
        conhecimentoDH: this.contarOcorrencias(data, 'conhecimento_direitos_humanos'),
        conheceDeclaracao: this.contarOcorrencias(data, 'conhece_declaracao'),
        direitosDigitaisFisicos: this.contarOcorrencias(data, 'direitos_digitais_fisicos'),
        direitosAmeacados: this.contarArrayOcorrencias(data, 'direitos_ameacados'),
        preocupacaoDados: this.contarOcorrencias(data, 'preocupacao_dados'),
        experienciaNegativa: this.contarOcorrencias(data, 'experiencia_negativa'),
        educacaoSuficiente: this.contarOcorrencias(data, 'educacao_suficiente'),
        responsabilidadeProtecao: this.contarArrayOcorrencias(data, 'responsabilidade_protecao'),
        regulamentacaoSuficiente: this.contarOcorrencias(data, 'regulamentacao_suficiente'),
        preocupacaoIA: this.contarOcorrencias(data, 'preocupacao_ia'),
        aspectosPreocupantesIA: this.contarArrayOcorrencias(data, 'aspectos_preocupantes_ia'),
        educacaoDigitalSuficiente: this.contarOcorrencias(data, 'educacao_digital_suficiente')
      }

      return { success: true, data: estatisticas }
    } catch (error) {
      console.error('Erro ao obter estatísticas:', error)
      return { success: false, error: error.message }
    }
  },

  // Função auxiliar para contar ocorrências
  contarOcorrencias(data, campo) {
    const contagem = {}
    data.forEach(item => {
      const valor = item[campo]
      if (valor) {
        contagem[valor] = (contagem[valor] || 0) + 1
      }
    })
    return contagem
  },

  // Função auxiliar para contar ocorrências em arrays
  contarArrayOcorrencias(data, campo) {
    const contagem = {}
    data.forEach(item => {
      const array = item[campo]
      if (Array.isArray(array)) {
        array.forEach(valor => {
          contagem[valor] = (contagem[valor] || 0) + 1
        })
      }
    })
    return contagem
  }
}

