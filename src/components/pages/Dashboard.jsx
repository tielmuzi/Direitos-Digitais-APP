import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts'
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Shield,
  RefreshCw,
  Download,
  Info
} from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

const Dashboard = () => {
  const [dadosQuestionario, setDadosQuestionario] = useState(null)
  const [dadosViolacao, setDadosViolacao] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState(new Date())

  // Cores para os gráficos
  const CORES = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
  ]

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    setCarregando(true)
    try {
      // Importar serviços dinamicamente
      const { questionarioService } = await import('../../services/questionarioService')
      const { violacaoService } = await import('../../services/violacaoService')

      // Carregar dados dos questionários
      const resultadoQuestionario = await questionarioService.obterEstatisticas()
      if (resultadoQuestionario.success) {
        setDadosQuestionario(resultadoQuestionario.data)
      }

      // Carregar dados das violações
      const resultadoViolacao = await violacaoService.obterEstatisticas()
      if (resultadoViolacao.success) {
        setDadosViolacao(resultadoViolacao.data)
      }

      setUltimaAtualizacao(new Date())
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
      // Dados de exemplo para demonstração
      setDadosQuestionario(gerarDadosExemplo())
      setDadosViolacao(gerarDadosViolacaoExemplo())
    } finally {
      setCarregando(false)
    }
  }

  // Função para gerar dados de exemplo
  const gerarDadosExemplo = () => ({
    total: 150,
    faixaEtaria: {
      "18-25 anos": 45,
      "26-35 anos": 38,
      "36-45 anos": 32,
      "46-60 anos": 25,
      "Mais de 60 anos": 10
    },
    genero: {
      "Feminino": 78,
      "Masculino": 65,
      "Não especifico": 7
    },
    conhecimentoDH: {
      "3 (Médio)": 55,
      "4 (Alto)": 42,
      "2 (Baixo)": 28,
      "5 (Muito alto)": 15,
      "1 (Muito baixo)": 10
    },
    direitosAmeacados: {
      "Privacidade": 89,
      "Liberdade de expressão": 67,
      "Proteção contra violência e assédio": 54,
      "Acesso à informação": 43,
      "Igualdade e não discriminação": 38,
      "Direito ao esquecimento": 32,
      "Direito à educação": 27
    },
    experienciaNegativa: {
      "Não": 78,
      "Sim": 52,
      "Prefiro não responder": 20
    },
    preocupacaoIA: {
      "4 (Muito preocupado)": 48,
      "3 (Moderadamente preocupado)": 42,
      "5 (Extremamente preocupado)": 35,
      "2 (Pouco preocupado)": 18,
      "1 (Nada preocupado)": 7
    }
  })

  const gerarDadosViolacaoExemplo = () => ({
    total: 45,
    tipoViolacao: {
      "Violação de privacidade": 18,
      "Cyberbullying": 12,
      "Assédio online": 10,
      "Discurso de ódio": 8,
      "Fraude financeira": 6,
      "Invasão de contas": 5
    },
    gravidade: {
      "Moderada - Causou estresse e preocupação": 18,
      "Grave - Causou danos significativos": 15,
      "Leve - Causou desconforto mínimo": 8,
      "Muito grave - Causou danos severos e duradouros": 4
    },
    plataforma: {
      "Redes sociais (Facebook, Instagram, Twitter, etc.)": 25,
      "Aplicativos de mensagem (WhatsApp, Telegram, etc.)": 12,
      "E-mail": 5,
      "E-commerce": 3
    }
  })

  // Função para converter dados para formato do gráfico
  const converterParaGrafico = (dados) => {
    return Object.entries(dados).map(([nome, valor]) => ({
      nome: nome.length > 20 ? nome.substring(0, 20) + '...' : nome,
      nomeCompleto: nome,
      valor
    }))
  }

  // Componente de gráfico de barras
  const GraficoBarras = ({ dados, titulo, altura = 300 }) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5" />
          <span>{titulo}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={altura}>
          <BarChart data={converterParaGrafico(dados)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="nome" 
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
            />
            <YAxis />
            <Tooltip 
              labelFormatter={(label, payload) => {
                const item = payload?.[0]?.payload
                return item?.nomeCompleto || label
              }}
            />
            <Bar dataKey="valor" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )

  // Componente de gráfico de pizza
  const GraficoPizza = ({ dados, titulo }) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <PieChartIcon className="h-5 w-5" />
          <span>{titulo}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={converterParaGrafico(dados)}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ nome, valor, percent }) => `${nome}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="valor"
            >
              {converterParaGrafico(dados).map((entry, index) => (
                <Cell key={`cell-${index}`} fill={CORES[index % CORES.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )

  // Componente de estatísticas resumidas
  const EstatisticasResumo = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total de Respostas</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{dadosQuestionario?.total || 0}</div>
          <p className="text-xs text-muted-foreground">Questionários respondidos</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Violações Relatadas</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{dadosViolacao?.total || 0}</div>
          <p className="text-xs text-muted-foreground">Relatos de violação</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Experiências Negativas</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dadosQuestionario?.experienciaNegativa?.["Sim"] || 0}
          </div>
          <p className="text-xs text-muted-foreground">Relataram experiências negativas</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Direito Mais Ameaçado</CardTitle>
          <Shield className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-sm font-bold">
            {dadosQuestionario?.direitosAmeacados ? 
              Object.keys(dadosQuestionario.direitosAmeacados)[0] : 
              'Privacidade'
            }
          </div>
          <p className="text-xs text-muted-foreground">Mais citado pelos participantes</p>
        </CardContent>
      </Card>
    </div>
  )

  if (carregando) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <RefreshCw className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-spin" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Carregando Dashboard...</h1>
            <p className="text-gray-600">Processando dados da pesquisa</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Dashboard - Direitos Digitais
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            Visualização em tempo real dos dados coletados sobre direitos humanos no ambiente digital
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Badge variant="outline" className="text-sm">
              Última atualização: {ultimaAtualizacao.toLocaleString('pt-BR')}
            </Badge>
            <Button onClick={carregarDados} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar Dados
            </Button>
          </div>
        </div>

        <Alert className="mb-8">
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Dados Anônimos:</strong> Todos os dados apresentados neste dashboard são completamente 
            anônimos e agregados, garantindo a privacidade dos participantes da pesquisa.
          </AlertDescription>
        </Alert>

        {/* Estatísticas Resumidas */}
        <EstatisticasResumo />

        {/* Tabs para diferentes visualizações */}
        <Tabs defaultValue="questionarios" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="questionarios">Dados dos Questionários</TabsTrigger>
            <TabsTrigger value="violacoes">Violações Relatadas</TabsTrigger>
          </TabsList>

          {/* Tab dos Questionários */}
          <TabsContent value="questionarios" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {dadosQuestionario?.faixaEtaria && (
                <GraficoBarras 
                  dados={dadosQuestionario.faixaEtaria} 
                  titulo="Distribuição por Faixa Etária" 
                />
              )}
              
              {dadosQuestionario?.genero && (
                <GraficoPizza 
                  dados={dadosQuestionario.genero} 
                  titulo="Distribuição por Gênero" 
                />
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {dadosQuestionario?.conhecimentoDH && (
                <GraficoBarras 
                  dados={dadosQuestionario.conhecimentoDH} 
                  titulo="Conhecimento sobre Direitos Humanos" 
                />
              )}
              
              {dadosQuestionario?.experienciaNegativa && (
                <GraficoPizza 
                  dados={dadosQuestionario.experienciaNegativa} 
                  titulo="Experiências Negativas no Digital" 
                />
              )}
            </div>

            {dadosQuestionario?.direitosAmeacados && (
              <GraficoBarras 
                dados={dadosQuestionario.direitosAmeacados} 
                titulo="Direitos Mais Ameaçados no Ambiente Digital" 
                altura={400}
              />
            )}

            {dadosQuestionario?.preocupacaoIA && (
              <GraficoBarras 
                dados={dadosQuestionario.preocupacaoIA} 
                titulo="Nível de Preocupação com Inteligência Artificial" 
                altura={300}
              />
            )}
          </TabsContent>

          {/* Tab das Violações */}
          <TabsContent value="violacoes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {dadosViolacao?.tipoViolacao && (
                <GraficoBarras 
                  dados={dadosViolacao.tipoViolacao} 
                  titulo="Tipos de Violação Mais Relatados" 
                  altura={400}
                />
              )}
              
              {dadosViolacao?.gravidade && (
                <GraficoPizza 
                  dados={dadosViolacao.gravidade} 
                  titulo="Gravidade das Violações" 
                />
              )}
            </div>

            {dadosViolacao?.plataforma && (
              <GraficoBarras 
                dados={dadosViolacao.plataforma} 
                titulo="Plataformas Onde Ocorreram as Violações" 
                altura={300}
              />
            )}

            <Card>
              <CardHeader>
                <CardTitle>Insights sobre Violações</CardTitle>
                <CardDescription>
                  Análise dos dados coletados sobre violações de direitos digitais
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {dadosViolacao?.total || 0}
                      </div>
                      <div className="text-sm text-red-800">Total de Violações</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {dadosViolacao?.tipoViolacao ? 
                          Object.keys(dadosViolacao.tipoViolacao)[0] : 
                          'Privacidade'
                        }
                      </div>
                      <div className="text-sm text-orange-800">Tipo Mais Comum</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {dadosViolacao?.plataforma ? 
                          Object.keys(dadosViolacao.plataforma)[0] : 
                          'Redes Sociais'
                        }
                      </div>
                      <div className="text-sm text-blue-800">Plataforma Principal</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Seção de Relacionamento com ODS 16 */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Relação com ODS 16 - Paz, Justiça e Instituições Eficazes</span>
            </CardTitle>
            <CardDescription>
              Como os dados coletados se relacionam com os Objetivos de Desenvolvimento Sustentável
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-700">
                Os dados coletados nesta pesquisa contribuem diretamente para o ODS 16, que visa promover 
                sociedades pacíficas e inclusivas para o desenvolvimento sustentável, proporcionar o acesso 
                à justiça para todos e construir instituições eficazes, responsáveis e inclusivas em todos os níveis.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Meta 16.1</h4>
                  <p className="text-sm text-blue-800">
                    Reduzir significativamente todas as formas de violência - incluindo violência digital 
                    como cyberbullying e assédio online.
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Meta 16.3</h4>
                  <p className="text-sm text-green-800">
                    Promover o Estado de Direito e garantir o acesso igual à justiça - incluindo 
                    mecanismos de denúncia para crimes digitais.
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">Meta 16.6</h4>
                  <p className="text-sm text-purple-800">
                    Desenvolver instituições eficazes, responsáveis e transparentes - incluindo 
                    regulamentação adequada do ambiente digital.
                  </p>
                </div>
                
                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-900 mb-2">Meta 16.10</h4>
                  <p className="text-sm text-orange-800">
                    Assegurar o acesso público à informação e proteger as liberdades fundamentais - 
                    incluindo direitos digitais e privacidade online.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

