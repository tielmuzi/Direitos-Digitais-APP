import { Shield } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-blue-400" />
            <span className="text-lg font-semibold">Direitos Digitais</span>
          </div>
          
          <div className="text-center text-sm text-gray-300 max-w-2xl">
            <p className="mb-2">
              Projeto Acadêmico sobre Direitos Humanos e o Universo Digital
            </p>
             <p>
              Desenvolvido por Salatiel Muzi Martins - Curso Ciência da Computação (UNIG).
            </p>
            <p>
              © 2025 - Todos os direitos reservados
            </p>
          </div>
          
          <div className="text-xs text-gray-400 text-center">
            <p>
              Este projeto tem fins educacionais e visa promover a conscientização sobre direitos humanos no ambiente digital.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

