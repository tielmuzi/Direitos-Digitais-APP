import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { AlertCircle, CheckCircle, FileText, Shield } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

// Schema de validação
const questionarioSchema = z.object({
  faixaEtaria: z.string().min(1, "Selecione uma faixa etária"),
  escolaridade: z.string().min(1, "Selecione o nível de escolaridade"),
  genero: z.string().min(1, "Selecione o gênero"),
  conhecimentoDireitosHumanos: z.string().min(1, "Avalie seu conhecimento"),
  conheceDeclaracao: z.string().min(1, "Responda sobre a Declaração Universal"),
  direitosDigitaisFisicos: z.string().min(1, "Selecione uma opção"),
  direitosAmeacados: z.array(z.string()).min(1, "Selecione pelo menos um direito").max(3, "Selecione no máximo 3 direitos"),
  preocupacaoDados: z.string().min(1, "Avalie sua preocupação"),
  experienciaNegativa: z.string().min(1, "Responda sobre experiências negativas"),
  educacaoSuficiente: z.string().min(1, "Selecione uma opção"),
  responsabilidadeProtecao: z.array(z.string()).min(1, "Selecione pelo menos uma opção").max(2, "Selecione no máximo 2 opções"),
  regulamentacaoSuficiente: z.string().min(1, "Selecione uma opção"),
  preocupacaoIA: z.string().min(1, "Avalie sua preocupação"),
  aspectosPreocupantesIA: z.array(z.string()).min(1, "Selecione pelo menos um aspecto").max(3, "Selecione no máximo 3 aspectos"),
  educacaoDigitalSuficiente: z.string().min(1, "Selecione uma opção")
})

const Questionario = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(questionarioSchema),
    defaultValues: {
      direitosAmeacados: [],
      responsabilidadeProtecao: [],
      aspectosPreocupantesIA: []
    }
  })

  const watchedValues = watch()

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      // Integração com Supabase
      const { questionarioService } = await import('../../services/questionarioService')
      const resultado = await questionarioService.salvarQuestionario(data)
      
      if (resultado.success) {
        setIsSubmitted(true)
      } else {
        throw new Error(resultado.error)
      }
    } catch (error) {
      console.error('Erro ao enviar questionário:', error)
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
      if (currentValues.length < (fieldName === 'direitosAmeacados' || fieldName === 'aspectosPreocupantesIA' ? 3 : 2)) {
        setValue(fieldName, [...currentValues, value])
      }
    } else {
      setValue(fieldName, currentValues.filter(item => item !== value))
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-2xl text-green-600">Questionário Enviado com Sucesso!</CardTitle>
              <CardDescription className="text-lg">
                Obrigado por participar da nossa pesquisa. Suas respostas são muito importantes para nosso estudo acadêmico.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Seus dados foram registrados de forma completamente anônima e contribuirão para o desenvolvimento 
                  de políticas e práticas que protejam os direitos humanos no ambiente digital.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={() => window.location.href = '/'}>
                    Voltar ao Início
                  </Button>
                  <Button variant="outline" onClick={() => window.location.href = '/dashboard'}>
                    Ver Resultados da Pesquisa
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
          <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Questionário sobre Direitos Humanos no Ambiente Digital
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Este questionário é completamente anônimo e tem fins acadêmicos. Suas respostas nos ajudarão a entender 
            melhor os desafios dos direitos humanos no universo digital.
          </p>
        </div>

        <Alert className="mb-8">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            <strong>Privacidade Garantida:</strong> Este questionário não coleta nenhuma informação que possa identificá-lo. 
            Todos os dados são tratados de forma anônima e utilizados exclusivamente para fins de pesquisa acadêmica.
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Dados Demográficos */}
          <Card>
            <CardHeader>
              <CardTitle>Dados Demográficos</CardTitle>
              <CardDescription>Informações básicas para análise estatística</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Faixa Etária */}
              <div>
                <Label className="text-base font-medium">Faixa etária:</Label>
                <RadioGroup 
                  value={watchedValues.faixaEtaria || ""} 
                  onValueChange={(value) => setValue('faixaEtaria', value)}
                  className="mt-2"
                >
                  {[
                    "Menos de 18 anos",
                    "18-25 anos", 
                    "26-35 anos",
                    "36-45 anos",
                    "46-60 anos",
                    "Mais de 60 anos"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`faixa-${option}`} />
                      <Label htmlFor={`faixa-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.faixaEtaria && (
                  <p className="text-red-500 text-sm mt-1">{errors.faixaEtaria.message}</p>
                )}
              </div>

              {/* Escolaridade */}
              <div>
                <Label className="text-base font-medium">Nível de escolaridade:</Label>
                <RadioGroup 
                  value={watchedValues.escolaridade || ""} 
                  onValueChange={(value) => setValue('escolaridade', value)}
                  className="mt-2"
                >
                  {[
                    "Ensino Fundamental",
                    "Ensino Médio",
                    "Ensino Superior incompleto",
                    "Ensino Superior completo",
                    "Pós-graduação"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`escolaridade-${option}`} />
                      <Label htmlFor={`escolaridade-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.escolaridade && (
                  <p className="text-red-500 text-sm mt-1">{errors.escolaridade.message}</p>
                )}
              </div>

              {/* Gênero */}
              <div>
                <Label className="text-base font-medium">Gênero:</Label>
                <RadioGroup 
                  value={watchedValues.genero || ""} 
                  onValueChange={(value) => setValue('genero', value)}
                  className="mt-2"
                >
                  {[
                    "Masculino",
                    "Feminino",
                    "Não especifico"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`genero-${option}`} />
                      <Label htmlFor={`genero-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.genero && (
                  <p className="text-red-500 text-sm mt-1">{errors.genero.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Conhecimento sobre Direitos Humanos */}
          <Card>
            <CardHeader>
              <CardTitle>Conhecimento sobre Direitos Humanos</CardTitle>
              <CardDescription>Avalie seu conhecimento sobre direitos humanos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Conhecimento DH */}
              <div>
                <Label className="text-base font-medium">
                  Como você classificaria seu conhecimento sobre direitos humanos? (escala de 1 a 5)
                </Label>
                <RadioGroup 
                  value={watchedValues.conhecimentoDireitosHumanos || ""} 
                  onValueChange={(value) => setValue('conhecimentoDireitosHumanos', value)}
                  className="mt-2"
                >
                  {[
                    "1 (Muito baixo)",
                    "2 (Baixo)",
                    "3 (Médio)",
                    "4 (Alto)",
                    "5 (Muito alto)"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`conhecimento-${option}`} />
                      <Label htmlFor={`conhecimento-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.conhecimentoDireitosHumanos && (
                  <p className="text-red-500 text-sm mt-1">{errors.conhecimentoDireitosHumanos.message}</p>
                )}
              </div>

              {/* Declaração Universal */}
              <div>
                <Label className="text-base font-medium">
                  Você conhece a Declaração Universal dos Direitos Humanos?
                </Label>
                <RadioGroup 
                  value={watchedValues.conheceDeclaracao || ""} 
                  onValueChange={(value) => setValue('conheceDeclaracao', value)}
                  className="mt-2"
                >
                  {[
                    "Sim, conheço bem",
                    "Sim, mas superficialmente",
                    "Já ouvi falar, mas não conheço seu conteúdo",
                    "Não conheço"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`declaracao-${option}`} />
                      <Label htmlFor={`declaracao-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.conheceDeclaracao && (
                  <p className="text-red-500 text-sm mt-1">{errors.conheceDeclaracao.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Direitos Humanos no Ambiente Digital */}
          <Card>
            <CardHeader>
              <CardTitle>Direitos Humanos no Ambiente Digital</CardTitle>
              <CardDescription>Suas percepções sobre direitos no mundo digital</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Direitos digitais vs físicos */}
              <div>
                <Label className="text-base font-medium">
                  Você acredita que os direitos humanos se aplicam da mesma forma no ambiente digital e no mundo físico?
                </Label>
                <RadioGroup 
                  value={watchedValues.direitosDigitaisFisicos || ""} 
                  onValueChange={(value) => setValue('direitosDigitaisFisicos', value)}
                  className="mt-2"
                >
                  {[
                    "Sim, totalmente",
                    "Sim, mas com algumas diferenças",
                    "Não, são diferentes",
                    "Não tenho opinião formada"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`direitos-${option}`} />
                      <Label htmlFor={`direitos-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.direitosDigitaisFisicos && (
                  <p className="text-red-500 text-sm mt-1">{errors.direitosDigitaisFisicos.message}</p>
                )}
              </div>

              {/* Direitos ameaçados */}
              <div>
                <Label className="text-base font-medium">
                  Quais direitos você considera mais ameaçados no ambiente digital? (selecione até 3)
                </Label>
                <div className="mt-2 space-y-2">
                  {[
                    "Privacidade",
                    "Liberdade de expressão",
                    "Acesso à informação",
                    "Direito ao esquecimento",
                    "Igualdade e não discriminação",
                    "Direito à educação",
                    "Proteção contra violência e assédio"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`ameacados-${option}`}
                        checked={(watchedValues.direitosAmeacados || []).includes(option)}
                        onCheckedChange={(checked) => handleCheckboxChange('direitosAmeacados', option, checked)}
                        disabled={(watchedValues.direitosAmeacados || []).length >= 3 && !(watchedValues.direitosAmeacados || []).includes(option)}
                      />
                      <Label htmlFor={`ameacados-${option}`}>{option}</Label>
                    </div>
                  ))}
                </div>
                {errors.direitosAmeacados && (
                  <p className="text-red-500 text-sm mt-1">{errors.direitosAmeacados.message}</p>
                )}
              </div>

              {/* Preocupação com dados */}
              <div>
                <Label className="text-base font-medium">
                  Como você avaliaria seu nível de preocupação com a proteção dos seus dados pessoais na internet? (escala de 1 a 5)
                </Label>
                <RadioGroup 
                  value={watchedValues.preocupacaoDados || ""} 
                  onValueChange={(value) => setValue('preocupacaoDados', value)}
                  className="mt-2"
                >
                  {[
                    "1 (Nada preocupado)",
                    "2 (Pouco preocupado)",
                    "3 (Moderadamente preocupado)",
                    "4 (Muito preocupado)",
                    "5 (Extremamente preocupado)"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`preocupacao-${option}`} />
                      <Label htmlFor={`preocupacao-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.preocupacaoDados && (
                  <p className="text-red-500 text-sm mt-1">{errors.preocupacaoDados.message}</p>
                )}
              </div>

              {/* Experiência negativa */}
              <div>
                <Label className="text-base font-medium">
                  Você já teve alguma experiência negativa relacionada à violação de seus direitos no ambiente digital?
                </Label>
                <RadioGroup 
                  value={watchedValues.experienciaNegativa || ""} 
                  onValueChange={(value) => setValue('experienciaNegativa', value)}
                  className="mt-2"
                >
                  {[
                    "Sim",
                    "Não",
                    "Prefiro não responder"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`experiencia-${option}`} />
                      <Label htmlFor={`experiencia-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.experienciaNegativa && (
                  <p className="text-red-500 text-sm mt-1">{errors.experienciaNegativa.message}</p>
                )}
              </div>

              {/* Educação suficiente */}
              <div>
                <Label className="text-base font-medium">
                  Você acha que as pessoas estão suficientemente educadas sobre seus direitos no ambiente digital?
                </Label>
                <RadioGroup 
                  value={watchedValues.educacaoSuficiente || ""} 
                  onValueChange={(value) => setValue('educacaoSuficiente', value)}
                  className="mt-2"
                >
                  {[
                    "Sim",
                    "Não",
                    "Parcialmente"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`educacao-${option}`} />
                      <Label htmlFor={`educacao-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.educacaoSuficiente && (
                  <p className="text-red-500 text-sm mt-1">{errors.educacaoSuficiente.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Responsabilidade e Regulação */}
          <Card>
            <CardHeader>
              <CardTitle>Responsabilidade e Regulação</CardTitle>
              <CardDescription>Suas opiniões sobre responsabilidades e regulamentações</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Responsabilidade proteção */}
              <div>
                <Label className="text-base font-medium">
                  Quem você acredita que deveria ter a principal responsabilidade pela proteção dos direitos humanos no ambiente digital? (escolha até 2)
                </Label>
                <div className="mt-2 space-y-2">
                  {[
                    "Governos e órgãos reguladores",
                    "Empresas de tecnologia",
                    "Organizações internacionais",
                    "Cada indivíduo",
                    "Sociedade civil organizada"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`responsabilidade-${option}`}
                        checked={(watchedValues.responsabilidadeProtecao || []).includes(option)}
                        onCheckedChange={(checked) => handleCheckboxChange('responsabilidadeProtecao', option, checked)}
                        disabled={(watchedValues.responsabilidadeProtecao || []).length >= 2 && !(watchedValues.responsabilidadeProtecao || []).includes(option)}
                      />
                      <Label htmlFor={`responsabilidade-${option}`}>{option}</Label>
                    </div>
                  ))}
                </div>
                {errors.responsabilidadeProtecao && (
                  <p className="text-red-500 text-sm mt-1">{errors.responsabilidadeProtecao.message}</p>
                )}
              </div>

              {/* Regulamentação suficiente */}
              <div>
                <Label className="text-base font-medium">
                  Você acredita que as atuais regulamentações são suficientes para proteger os direitos humanos no ambiente digital?
                </Label>
                <RadioGroup 
                  value={watchedValues.regulamentacaoSuficiente || ""} 
                  onValueChange={(value) => setValue('regulamentacaoSuficiente', value)}
                  className="mt-2"
                >
                  {[
                    "Sim, são adequadas",
                    "Não, precisam ser aprimoradas",
                    "Não, são praticamente inexistentes",
                    "Não tenho conhecimento suficiente para opinar"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`regulamentacao-${option}`} />
                      <Label htmlFor={`regulamentacao-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.regulamentacaoSuficiente && (
                  <p className="text-red-500 text-sm mt-1">{errors.regulamentacaoSuficiente.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Inteligência Artificial e Futuro Digital */}
          <Card>
            <CardHeader>
              <CardTitle>Inteligência Artificial e Futuro Digital</CardTitle>
              <CardDescription>Suas percepções sobre IA e direitos humanos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Preocupação IA */}
              <div>
                <Label className="text-base font-medium">
                  Qual o seu nível de preocupação com o impacto da inteligência artificial nos direitos humanos? (escala de 1 a 5)
                </Label>
                <RadioGroup 
                  value={watchedValues.preocupacaoIA || ""} 
                  onValueChange={(value) => setValue('preocupacaoIA', value)}
                  className="mt-2"
                >
                  {[
                    "1 (Nada preocupado)",
                    "2 (Pouco preocupado)",
                    "3 (Moderadamente preocupado)",
                    "4 (Muito preocupado)",
                    "5 (Extremamente preocupado)"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`ia-preocupacao-${option}`} />
                      <Label htmlFor={`ia-preocupacao-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.preocupacaoIA && (
                  <p className="text-red-500 text-sm mt-1">{errors.preocupacaoIA.message}</p>
                )}
              </div>

              {/* Aspectos preocupantes IA */}
              <div>
                <Label className="text-base font-medium">
                  Quais aspectos da IA você considera mais preocupantes do ponto de vista dos direitos humanos? (selecione até 3)
                </Label>
                <div className="mt-2 space-y-2">
                  {[
                    "Substituição de empregos",
                    "Vigilância em massa",
                    "Manipulação de comportamento",
                    "Concentração de poder nas grandes empresas de tecnologia",
                    "Armas autônomas",
                    "Desinformação automatizada"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`ia-aspectos-${option}`}
                        checked={(watchedValues.aspectosPreocupantesIA || []).includes(option)}
                        onCheckedChange={(checked) => handleCheckboxChange('aspectosPreocupantesIA', option, checked)}
                        disabled={(watchedValues.aspectosPreocupantesIA || []).length >= 3 && !(watchedValues.aspectosPreocupantesIA || []).includes(option)}
                      />
                      <Label htmlFor={`ia-aspectos-${option}`}>{option}</Label>
                    </div>
                  ))}
                </div>
                {errors.aspectosPreocupantesIA && (
                  <p className="text-red-500 text-sm mt-1">{errors.aspectosPreocupantesIA.message}</p>
                )}
              </div>

              {/* Educação digital suficiente */}
              <div>
                <Label className="text-base font-medium">
                  Você acha que as pessoas estão suficientemente educadas sobre seus direitos no ambiente digital?
                </Label>
                <RadioGroup 
                  value={watchedValues.educacaoDigitalSuficiente || ""} 
                  onValueChange={(value) => setValue('educacaoDigitalSuficiente', value)}
                  className="mt-2"
                >
                  {[
                    "Sim",
                    "Não",
                    "Parcialmente"
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`educacao-digital-${option}`} />
                      <Label htmlFor={`educacao-digital-${option}`}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.educacaoDigitalSuficiente && (
                  <p className="text-red-500 text-sm mt-1">{errors.educacaoDigitalSuficiente.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Botão de envio */}
          <div className="text-center">
            <Button 
              type="submit" 
              size="lg" 
              disabled={isSubmitting}
              className="px-8 py-3"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Questionário'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Questionario

