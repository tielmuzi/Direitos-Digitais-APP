import { Shield, AlertTriangle, Eye, MessageSquare, Zap, Megaphone, CreditCard, FileText, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const Home = () => {
  const threats = [
    {
      icon: Eye,
      title: "Violação de Privacidade",
      description: "A violação de privacidade no ambiente digital ocorre quando informações pessoais são coletadas, armazenadas, processadas ou compartilhadas sem o consentimento adequado do usuário. Isso inclui o acesso não autorizado a dados pessoais, como histórico de navegação, localização, conversas privadas, fotos e documentos. As empresas de tecnologia frequentemente coletam dados extensivos sobre seus usuários através de cookies, pixels de rastreamento e outras tecnologias, muitas vezes sem transparência suficiente sobre como esses dados são utilizados. A violação de privacidade pode resultar em consequências graves, incluindo roubo de identidade, chantagem, discriminação e perda de autonomia pessoal. É fundamental que os usuários compreendam seus direitos de privacidade e exijam transparência das empresas sobre suas práticas de coleta e uso de dados.",
      color: "bg-red-50 border-red-200 text-red-800"
    },
    {
      icon: MessageSquare,
      title: "Cyberbullying e Assédio Online",
      description: "O cyberbullying e assédio online representam formas de violência digital que podem causar danos psicológicos profundos às vítimas. Essas práticas incluem intimidação, humilhação, ameaças, perseguição e outras formas de comportamento abusivo realizadas através de plataformas digitais como redes sociais, aplicativos de mensagens, jogos online e fóruns. O cyberbullying pode ser particularmente devastador porque o ambiente digital permite que o assédio seja persistente, público e viral, alcançando uma audiência muito maior do que o bullying tradicional. As vítimas podem experimentar ansiedade, depressão, isolamento social e, em casos extremos, pensamentos suicidas. É crucial que as plataformas digitais implementem mecanismos eficazes de denúncia e moderação, e que a sociedade desenvolva uma cultura de respeito e empatia no ambiente online.",
      color: "bg-orange-50 border-orange-200 text-orange-800"
    },
    {
      icon: Zap,
      title: "Ciberataques",
      description: "Os ciberataques são ações maliciosas direcionadas a sistemas, redes ou dispositivos digitais com o objetivo de causar danos, roubar informações ou interromper operações. Estes ataques podem assumir várias formas, incluindo malware, ransomware, phishing, ataques de negação de serviço (DDoS) e invasões de sistemas. Os ciberataques podem ter consequências devastadoras tanto para indivíduos quanto para organizações, resultando em perda de dados sensíveis, prejuízos financeiros, interrupção de serviços essenciais e violação da privacidade. Com a crescente dependência da tecnologia digital em todos os aspectos da vida moderna, a proteção contra ciberataques tornou-se uma questão crítica de segurança nacional e individual. É essencial que indivíduos e organizações implementem medidas robustas de cibersegurança e mantenham-se atualizados sobre as últimas ameaças e técnicas de proteção.",
      color: "bg-purple-50 border-purple-200 text-purple-800"
    },
    {
      icon: Megaphone,
      title: "Discurso de Ódio Online",
      description: "O discurso de ódio online refere-se a expressões que promovem, incitam ou justificam o ódio, a discriminação ou a violência contra indivíduos ou grupos com base em características como raça, religião, gênero, orientação sexual, nacionalidade ou outras identidades protegidas. No ambiente digital, o discurso de ódio pode se espalhar rapidamente e alcançar audiências globais, amplificando seu potencial de causar danos. Isso pode levar à marginalização de grupos vulneráveis, normalização da discriminação, radicalização de indivíduos e, em casos extremos, violência no mundo real. O combate ao discurso de ódio online requer um equilíbrio delicado entre a proteção da liberdade de expressão e a prevenção de danos. As plataformas digitais enfrentam o desafio de desenvolver políticas e tecnologias eficazes para identificar e remover conteúdo de ódio, enquanto preservam o debate legítimo e a diversidade de opiniões.",
      color: "bg-yellow-50 border-yellow-200 text-yellow-800"
    },
    {
      icon: CreditCard,
      title: "Fraudes e Crimes Financeiros",
      description: "As fraudes e crimes financeiros no ambiente digital envolvem o uso de tecnologias para enganar vítimas e obter acesso não autorizado a recursos financeiros. Isso inclui esquemas de phishing para roubar credenciais bancárias, fraudes em cartões de crédito, golpes de investimento online, roubo de criptomoedas e manipulação de sistemas de pagamento digital. Com o crescimento do comércio eletrônico e dos serviços financeiros digitais, os criminosos desenvolveram métodos cada vez mais sofisticados para explorar vulnerabilidades tecnológicas e humanas. As vítimas podem sofrer perdas financeiras significativas, danos ao histórico de crédito e estresse emocional. A prevenção de fraudes financeiras digitais requer educação dos usuários sobre práticas seguras, implementação de tecnologias de segurança robustas pelos provedores de serviços financeiros e cooperação entre instituições financeiras, empresas de tecnologia e autoridades policiais para identificar e processar criminosos.",
      color: "bg-green-50 border-green-200 text-green-800"
    },
    {
      icon: FileText,
      title: "Manipulação de Informações e Desinformação",
      description: "A manipulação de informações e desinformação no ambiente digital refere-se à criação, distribuição e amplificação deliberada de informações falsas, enganosas ou distorcidas com o objetivo de influenciar opiniões públicas, comportamentos ou decisões. Isso inclui notícias falsas, teorias conspiratórias, propaganda política, deepfakes e outras formas de conteúdo manipulado. A velocidade e alcance das plataformas digitais permitem que a desinformação se espalhe rapidamente, muitas vezes mais rápido do que as correções ou verificações de fatos. Isso pode ter consequências graves para a democracia, a saúde pública, a estabilidade social e a confiança nas instituições. A desinformação pode influenciar eleições, promover comportamentos perigosos durante crises de saúde pública e alimentar conflitos sociais. O combate à desinformação requer esforços coordenados entre plataformas digitais, verificadores de fatos, educadores, governos e a sociedade civil para promover a alfabetização midiática e desenvolver ferramentas eficazes de detecção e mitigação.",
      color: "bg-blue-50 border-blue-200 text-blue-800"
    }
  ]

  const handleLearnMore = () => {
    window.open('https://www.kaspersky.com.br/resource-center/threats/what-is-cybercrime', '_blank')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Shield className="h-16 w-16 mx-auto mb-6 text-blue-200" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Direitos Digitais
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Promovendo a conscientização sobre direitos humanos no universo digital
            </p>
            <p className="text-lg mb-8 text-blue-200 max-w-4xl mx-auto">
              Este projeto acadêmico visa educar e conscientizar sobre a importância dos direitos humanos 
              no ambiente digital, explorando os desafios e oportunidades da era tecnológica.
            </p>
          </div>
        </div>
      </section>

      {/* Threats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Principais Ameaças no Ambiente Digital
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Conheça os principais riscos e violações de direitos que podem ocorrer no universo digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {threats.map((threat, index) => {
              const IconComponent = threat.icon
              return (
                <Card key={index} className={`h-full ${threat.color} border-2 hover:shadow-lg transition-shadow`}>
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-3">
                      <IconComponent className="h-8 w-8" />
                      <CardTitle className="text-xl">{threat.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {threat.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Button 
              onClick={handleLearnMore}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sobre o Projeto
              </h2>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  O projeto "Direitos Digitais" é uma iniciativa acadêmica que busca promover a conscientização 
                  sobre a importância dos direitos humanos no ambiente digital. Em uma era onde a tecnologia 
                  permeia todos os aspectos de nossas vidas, é fundamental compreender como nossos direitos 
                  fundamentais se aplicam e podem ser protegidos no universo digital.
                </p>
                <p className="text-lg leading-relaxed">
                  Através de conteúdo educacional, questionários de pesquisa e análise de dados, este projeto 
                  visa contribuir para o desenvolvimento de políticas e práticas que garantam a proteção dos 
                  direitos humanos no ambiente digital, promovendo um futuro mais seguro e inclusivo para todos.
                </p>
                <p className="text-lg leading-relaxed">
                  Nossa missão é educar, conscientizar e empoderar indivíduos para que possam navegar no 
                  mundo digital de forma segura e informada, conhecendo seus direitos e sabendo como protegê-los.
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Objetivos do Projeto</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Shield className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Educar sobre direitos humanos no ambiente digital</span>
                </li>
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Identificar principais ameaças e violações</span>
                </li>
                <li className="flex items-start space-x-3">
                  <FileText className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Coletar dados para pesquisa acadêmica</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Megaphone className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Promover conscientização e mudança social</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Participe da Nossa Pesquisa
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Sua participação é fundamental para entendermos melhor os desafios dos direitos humanos 
            no ambiente digital. Contribua com nossa pesquisa acadêmica respondendo ao questionário anônimo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="outline"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3"
              onClick={() => window.location.href = '/questionario'}
            >
              Responder Questionário
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3"
              onClick={() => window.location.href = '/dashboard'}
            >
              Ver Resultados
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

