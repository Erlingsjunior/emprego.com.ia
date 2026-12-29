import type { VendasTemplateProps } from '../VendasTemplate.types'

export function Navegacao({ linkCompleta, videoUrl }: Pick<VendasTemplateProps, 'linkCompleta' | 'videoUrl'>) {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-5">
      <div className="flex items-center justify-between gap-3">
        <a href="/emprego" className="inline-flex min-h-11 items-center text-left text-sm font-black tracking-tight" aria-label="Voltar para o início">
          ← Voltar
        </a>
        <a
          href={linkCompleta}
          className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-black text-[var(--on-accent)] active:scale-[0.97] inline-flex min-h-11 items-center"
        >
          Quero o guia · R$ 24,89
        </a>
      </div>
      <nav aria-label="Nesta página" className="mt-4 flex flex-wrap gap-2">
        {[
          ...(videoUrl ? [['#video', '🎬 Vídeo']] : []),
          ['#como-funciona', '⚙️ Como funciona'],
          ['#por-dentro', '📖 Por dentro do guia'],
          ['#enquete', '🎤 Enquete profunda'],
          ['#autor', '🧠 Quem ensina'],
          ['#livros', '📚 Livros do Erling'],
          ['#oferta', '💸 Preço'],
          ['#faq', '❓ Perguntas'],
        ].map(([href, label]) => (
          <a key={href} href={href} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-bold">
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}
