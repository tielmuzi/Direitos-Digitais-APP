import { createClient } from '@supabase/supabase-js'

// Configurações do Supabase
// IMPORTANTE: Substitua estas URLs e chaves pelas suas próprias do projeto Supabase
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Função para testar a conexão
export const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('questionarios').select('count', { count: 'exact' })
    if (error) throw error
    return { success: true, message: 'Conexão estabelecida com sucesso' }
  } catch (error) {
    return { success: false, message: error.message }
  }
}

