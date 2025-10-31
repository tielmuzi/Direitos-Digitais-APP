import { supabase } from '../lib/supabase'

export const violacaoService = {
  // Salvar relato de violação
  async salvarViolacao(dados) {
    try {
      const { data, error } = await supabase
        .from('violacoes')
        .insert([{
          tipo_violacao: dados.tipoViolacao,
          gravidade: dados.gravidade,
          plataforma: dados.plataforma,
          frequencia: dados.frequencia,
          impacto: dados.impacto,
          descricao: dados.descricao,
          medidas: dados.medidas,
          apoio: dados.apoio,
          created_at: new Date().toISOString()
        }])

      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Erro ao salvar violação:', error)
      return { success: false, error: error.message }
    }
  },

  // Obter estatísticas das violações
  async obterEstatisticas() {
    try {
      const { data, error } = await supabase
        .from('violacoes')
        .select('*')

      if (error) throw error

      // Processar dados para estatísticas
      const total = data.length
      const estatisticas = {
        total,
        tipoViolacao: this.contarArrayOcorrencias(data, 'tipo_violacao'),
        gravidade: this.contarOcorrencias(data, 'gravidade'),
        plataforma: this.contarOcorrencias(data, 'plataforma'),
        frequencia: this.contarOcorrencias(data, 'frequencia'),
        impacto: this.contarArrayOcorrencias(data, 'impacto'),
        apoio: this.contarOcorrencias(data, 'apoio'),
        // Estatísticas por período
        porMes: this.contarPorPeriodo(data, 'mes'),
        porSemana: this.contarPorPeriodo(data, 'semana')
      }

      return { success: true, data: estatisticas }
    } catch (error) {
      console.error('Erro ao obter estatísticas de violações:', error)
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
  },

  // Função auxiliar para contar por período
  contarPorPeriodo(data, periodo) {
    const contagem = {}
    data.forEach(item => {
      const data_criacao = new Date(item.created_at)
      let chave

      if (periodo === 'mes') {
        chave = `${data_criacao.getFullYear()}-${String(data_criacao.getMonth() + 1).padStart(2, '0')}`
      } else if (periodo === 'semana') {
        const inicioSemana = new Date(data_criacao)
        inicioSemana.setDate(data_criacao.getDate() - data_criacao.getDay())
        chave = inicioSemana.toISOString().split('T')[0]
      }

      if (chave) {
        contagem[chave] = (contagem[chave] || 0) + 1
      }
    })
    return contagem
  }
}

