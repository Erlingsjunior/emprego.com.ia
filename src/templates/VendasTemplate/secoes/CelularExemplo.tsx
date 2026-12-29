export function CelularExemplo() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[320px] rounded-[2rem] border border-[var(--border)] bg-[#0a1c2e] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
    >
      <div className="rounded-[1.6rem] bg-[#0d2236] px-4 py-4">
        <div className="flex items-center gap-2">
          <span className="live-dot inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <p className="text-xs font-bold text-[var(--dim)]">AGENTE MONITOR · ATIVO</p>
          <p className="ml-auto text-xs text-[var(--dim)]">a cada 10 min</p>
        </div>
        <div className="mt-4 space-y-3 text-left">
          <div className="rounded-xl bg-[#12314d] p-3">
            <p className="text-[11px] font-bold text-[var(--blue-bright)]">09:02 · POST DE RECRUTADOR DETECTADO</p>
            <p className="mt-1 text-sm font-semibold leading-snug">“Estamos contratando! Vaga remota, início imediato. Currículo por e-mail.”</p>
          </div>
          <div className="rounded-xl bg-[#12314d] p-3">
            <p className="text-[11px] font-bold text-[var(--blue-bright)]">09:03 · FIT CONFERIDO</p>
            <p className="mt-1 text-sm leading-snug text-[var(--dim)]">Cargo, modelo e pretensão dentro do seu critério. Sem duplicação.</p>
          </div>
          <div className="rounded-xl border border-[var(--accent)]/50 bg-[#16290f] p-3">
            <p className="text-[11px] font-bold text-[var(--accent)]">09:04 · APLICAÇÃO ENVIADA ✓</p>
            <p className="mt-1 text-sm font-semibold leading-snug">Currículo ajustado pra vaga + comentário no post. Você entrou na frente da fila.</p>
          </div>
          <p className="pt-1 text-center text-[11px] text-[var(--dim)]">Você já aplicou. A maioria ainda nem abriu o LinkedIn.</p>
        </div>
      </div>
    </div>
  )
}
