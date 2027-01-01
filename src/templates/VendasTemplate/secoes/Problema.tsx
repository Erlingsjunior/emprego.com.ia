import { estilos as s } from '../VendasTemplate.styles'

export function Problema() {
  return (
    <section className={s.faixa}>
      <div className={s.largura}>
        <h2 className={s.titulo}>Você chega tarde porque procura no lugar errado</h2>
        <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-[var(--dim)]">
          <p>
            Muita vaga urgente não começa na aba Vagas. Começa num post de recrutador: <strong className="text-[var(--text)]">“Preciso de alguém para segunda. Currículo no e-mail.”</strong>
          </p>
          <p>Em pouco tempo a caixa dele enche. Quem só abre o LinkedIn à noite entra no fim da fila, mesmo sendo bom.</p>
          <p className="font-bold text-[var(--text)]">Você não precisa passar o dia no celular. Precisa de alguém olhando por você.</p>
        </div>
      </div>
    </section>
  )
}
