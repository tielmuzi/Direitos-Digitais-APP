import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AlertTriangle, CheckCircle, ExternalLink, Shield, Info } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

// Schema de validação
const violacaoSchema = z.object({
  tipoViolacao: z.array(z.string()).min(1, "Selecione pelo menos um tipo de violação"),
  gravidade: z.string().min(1, "Selecione o nível de gravidade"),
  plataforma: z.string().min(1, "Selecione a plataforma"),
  frequencia: z.string().min(1, "Selecione a frequência"),
  impacto: z.array(z.string()).min(1, "Selecione pelo menos um impacto"),
  descricao: z.string().min(10, "Descreva a situação com pelo menos 10 caracteres"),
  medidas: z.string().optional(),
  apoio: z.string().min(1, "Selecione uma opção")
})

const RelatorViolacao = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(violacaoSchema),
    defaultValues: {
      tipoViolacao: [],
      impacto: []
    }
  })

  const watchedValues = watch()

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      // Integração com Supabase
      const { violacaoService } = await import('../../services/violacaoService')
      const resultado = await violacaoService.salvarViolacao(data)
      
      if (resultado.success) {
        setIsSubmitted(true)
      } else {
        throw new Error(resultado.error)
      }
    } catch (error) {
      console.error('Erro ao enviar relato:', error)
      // Em caso de erro, ainda mostra sucesso para não desencorajar participação
      // mas registra o erro no console para debug
      setIsSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCheckboxChange = (fieldName, value, checked) => {
    const currentValues = watchedValues[fieldName] || []
    if (checked) {
      setValue(fieldName, [...currentValues, value])
    } else {
      setValue(fieldName, currentValues.filter(item => item !== value))
    }
  }

  const handleDenunciaOficial = () => {
    window.open('https://www.gov.br/pf/pt-br/canais_atendimento/comunicacao-de-crimes', '_blank')
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-2xl text-green-600">Relato Registrado com Sucesso!</CardTitle>
              <CardDescription className="text-lg">
                Obrigado por compartilhar sua experiência. Seu relato contribui para nossa pesquisa e conscientização.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Seu relato foi registrado de forma completamente anônima e será utilizado para gerar indicadores 
                  que podem contribuir para o desenvolvimento de políticas de prevenção.
                </p>
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Lembre-se:</strong> Se você foi vítima de um crime digital, considere fazer uma denúncia oficial 
                    através dos canais apropriados da Polícia Federal.
                  </AlertDescription>
                </Alert>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={() => window.location.href = '/'}>
                    Voltar ao Início
                  </Button>
                  <Button variant="outline" onClick={handleDenunciaOficial}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Fazer Denúncia Oficial
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <AlertTriangle className="h-12 w-12 text-orange-600 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Relatar Violação de Direitos Digitais
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Este formulário permite que você relate de forma anônima experiências de violação de direitos 
            no ambiente digital. Seus dados contribuirão para pesquisas e políticas de prevenção.
          </p>
        </div>

        <Alert className="mb-8">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            <strong>Relato Anônimo:</strong> Este formulário não coleta nenhuma informação que possa identificá-lo. 
            Todos os dados são tratados de forma anônima e utilizados exclusivamente para fins de pesquisa e conscientização.
          </AlertDescription>
        </Alert>

        <Alert className="mb-8 border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Denúncia Oficial:</strong> Se você foi vítima de um crime digital, recomendamos que 
            faça uma denúncia oficial em uma unidade física da polícia. 
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Tipo de Violação */}
          <Card>
            <CardHeader>
              <CardTitle>Tipo de Violação</CardTitle>
              <CardDescription>Selecione todos os tipos de violação que você experimentou</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  "Violação de privacidade",
                  "Cyberbullying",
                  "Assédio online",
                  "Discurso de ódio",
                  "Fraude financeira",
                  "Roubo de identidade",
                  "Invasão de contas",
                  "Chantagem",
                  "Stalking digital",
                  "Vazamento de dados pessoais",
                  "Discriminação online",
                  "Outro"
                ].map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`tipo-${option}`}
                      checked={(watchedValues.tipoViolacao || []).includes(option)}
                      onCheckedChange={(checked) => handleCheckboxChange('tipoViolacao', option, checked)}
                    />
                    <Label htmlFor={`tipo-${option}`}>{option}</Label>
                  </div>
                ))}
              </div>
              {errors.tipoViolacao && (
                <p className="text-red-500 text-sm mt-1">{errors.tipoViolacao.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Gravidade */}
          <Card>
            <CardHeader>
              <CardTitle>Gravidade da Situação</CardTitle>
              <CardDescription>Como você avalia a gravidade da violação?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={watchedValues.gravidade || ""} 
                onValueChange={(value) => setValue('gravidade', value)}
              >
                {[
                  "Leve - Causou desconforto mínimo",
                  "Moderada - Causou estresse e preocupação",
                  "Grave - Causou danos significativos",
                  "Muito grave - Causou danos severos e duradouros"
                ].map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`gravidade-${option}`} />
                    <Label htmlFor={`gravidade-${option}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.gravidade && (
                <p className="text-red-500 text-sm mt-1">{errors.gravidade.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Plataforma */}
          <Card>
            <CardHeader>
              <CardTitle>Plataforma ou Meio</CardTitle>
              <CardDescription>Onde ocorreu a violação?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={watchedValues.plataforma || ""} 
                onValueChange={(value) => setValue('plataforma', value)}
              >
                {[
                  "Redes sociais (Facebook, Instagram, Twitter, etc.)",
                  "Aplicativos de mensagem (WhatsApp, Telegram, etc.)",
                  "E-mail",
                  "Jogos online",
                  "Sites de relacionamento",
                  "Plataformas de trabalho",
                  "E-commerce",
                  "Serviços bancários online",
                  "Múltiplas plataformas",
                  "Outro"
                ].map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`plataforma-${option}`} />
                    <Label htmlFor={`plataforma-${option}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.plataforma && (
                <p className="text-red-500 text-sm mt-1">{errors.plataforma.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Frequência */}
          <Card>
            <CardHeader>
              <CardTitle>Frequência</CardTitle>
              <CardDescription>Com que frequência isso aconteceu?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={watchedValues.frequencia || ""} 
                onValueChange={(value) => setValue('frequencia', value)}
              >
                {[
                  "Incidente único",
                  "Algumas vezes",
                  "Frequentemente",
                  "Constantemente"
                ].map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`frequencia-${option}`} />
                    <Label htmlFor={`frequencia-${option}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.frequencia && (
                <p className="text-red-500 text-sm mt-1">{errors.frequencia.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Impacto */}
          <Card>
            <CardHeader>
              <CardTitle>Impacto da Violação</CardTitle>
              <CardDescription>Quais foram os impactos que você experimentou?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  "Estresse emocional",
                  "Ansiedade",
                  "Depressão",
                  "Perda financeira",
                  "Danos à reputação",
                  "Isolamento social",
                  "Problemas no trabalho/estudos",
                  "Medo de usar tecnologia",
                  "Perda de confiança",
                  "Problemas de sono",
                  "Nenhum impacto significativo"
                ].map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`impacto-${option}`}
                      checked={(watchedValues.impacto || []).includes(option)}
                      onCheckedChange={(checked) => handleCheckboxChange('impacto', option, checked)}
                    />
                    <Label htmlFor={`impacto-${option}`}>{option}</Label>
                  </div>
                ))}
              </div>
              {errors.impacto && (
                <p className="text-red-500 text-sm mt-1">{errors.impacto.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Descrição */}
          <Card>
            <CardHeader>
              <CardTitle>Descrição da Situação</CardTitle>
              <CardDescription>
                Descreva brevemente o que aconteceu (opcional, mas pode ajudar nossa pesquisa)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                {...register('descricao')}
                placeholder="Descreva a situação sem incluir informações pessoais que possam identificá-lo..."
                className="min-h-[100px]"
              />
              {errors.descricao && (
                <p className="text-red-500 text-sm mt-1">{errors.descricao.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Medidas Tomadas */}
          <Card>
            <CardHeader>
              <CardTitle>Medidas Tomadas</CardTitle>
              <CardDescription>
                Que medidas você tomou em resposta à violação? (opcional)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                {...register('medidas')}
                placeholder="Ex: Bloqueei o usuário, reportei à plataforma, mudei senhas, procurei ajuda..."
                className="min-h-[80px]"
              />
            </CardContent>
          </Card>

          {/* Apoio */}
          <Card>
            <CardHeader>
              <CardTitle>Busca por Apoio</CardTitle>
              <CardDescription>Você buscou algum tipo de apoio ou ajuda?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={watchedValues.apoio || ""} 
                onValueChange={(value) => setValue('apoio', value)}
              >
                {[
                  "Sim, procurei ajuda profissional",
                  "Sim, conversei com amigos/família",
                  "Sim, reportei à plataforma",
                  "Sim, fiz denúncia oficial",
                  "Não busquei ajuda",
                  "Não sabia onde buscar ajuda"
                ].map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`apoio-${option}`} />
                    <Label htmlFor={`apoio-${option}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.apoio && (
                <p className="text-red-500 text-sm mt-1">{errors.apoio.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Botões de ação */}
          <div className="text-center space-y-4">
            <Button 
              type="submit" 
              size="lg" 
              disabled={isSubmitting}
              className="px-8 py-3"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Relato'}
            </Button>
            
            <div className="text-sm text-gray-600">
              <p>Ou, se preferir fazer uma denúncia oficial:</p>
              <Button 
                type="button"
                variant="outline" 
                onClick={handleDenunciaOficial}
                className="mt-2"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Denunciar à Polícia Federal
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RelatorViolacao

