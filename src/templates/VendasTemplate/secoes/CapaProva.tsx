import { BotaoComprar } from './BotaoComprar'

export function CapaProva() {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-16 pt-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['09:02', 'Post detectado', 'O recrutador posta a vaga no feed. Seu agente enxerga em minutos — você não precisa estar olhando.'],
          ['09:04', 'Aplicação enviada', 'Currículo sob medida, pelo canal que o post pede. Você na frente da fila, não no fim dela.'],
          ['21:00', 'Lista do dia', 'Enviadas, avanços e o que só você pode fazer. Um minuto pra saber exatamente onde você está.'],
        ].map(([time, title, body]) => (
          <div key={time} className="rounded-2xl bg-[var(--surface)] p-5">
            <p className="font-mono text-sm font-bold text-[var(--blue-bright)]">{time}</p>
            <h2 className="mt-1.5 text-lg font-black">{title}</h2>
            <p className="mt-1 leading-relaxed text-[var(--dim)]">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Veja com os próprios olhos, antes de pagar um centavo</h2>
        <div className="mt-5 grid gap-3 font-semibold text-[var(--dim)] sm:grid-cols-2">
          <p>📖 Prévia real do guia, do agente monitor e da enquete profunda que reajusta seu LinkedIn e currículo</p>
          <p>🧠 Quem é o Erling: anos de stack, empresas, 3 apps próprios e chatbots de IA</p>
          <p>
            📚 Os 3 livros dele, incluindo <em>Fissura</em> e o Tratado
          </p>
          <p>💸 Preço fechado: R$ 19,90 ou R$ 24,89, Pix e garantia de 7 dias</p>
          <p>❓ Suas objeções respondidas, sem rodeio</p>
        </div>
        <div className="mt-7">
          <BotaoComprar href="/emprego/guia">VER COMO FUNCIONA E QUANTO CUSTA →</BotaoComprar>
        </div>
      </div>
    </section>
  )
}
