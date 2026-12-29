import { QIAO } from '@/config'

export function Rodape() {
  return (
    <footer className="border-t border-[var(--border)] px-5 py-8 text-center text-sm text-[var(--dim)]">
      <p>Emprego com IA: LinkedIn no Automático · Vendido por Erling Sriubas</p>
      <p className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <a href={`${QIAO}/suporte`} className="underline underline-offset-4">
          Ajuda
        </a>
        <a href={`${QIAO}/termos`} className="underline underline-offset-4">
          Termos de uso
        </a>
        <a href={`${QIAO}/privacidade`} className="underline underline-offset-4">
          Privacidade
        </a>
      </p>
    </footer>
  )
}
