import { Preco } from './Preco'

/** Fica no pé da tela do celular. */
export function BarraDeCompra({ href, rotulo }: { href: string; rotulo: string }) {
  return (
    <>
      <div className="h-24 sm:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg)]/95 px-4 pt-3 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className="text-xs font-bold text-[var(--dim)]">Guia + prompts</p>
            <p className="text-lg leading-none font-black"><Preco /></p>
          </div>
          <a href={href} className="flex-1 rounded-xl bg-[var(--accent)] px-3 py-3.5 text-center font-black text-[var(--on-accent)] active:scale-[0.98]">
            {rotulo}
          </a>
        </div>
        <p className="pt-1.5 pb-1 text-center text-xs font-semibold text-[var(--dim)]">Pix · liberação automática · garantia de 7 dias</p>
      </div>
    </>
  )
}
