import { estilos as s } from '../VendasTemplate.styles'

const PASSOS = [
  ['Conte a sua história', '40 a 60 minutos, uma vez só', 'Você cola o primeiro prompt no Muse, o agente de IA da Meta, a dona do Instagram. Ele tem versão gratuita. Ali, ele te entrevista em 8 blocos, como um bom recrutador faria, e com as suas respostas reescreve seu LinkedIn e seu currículo. Não inventa nada e só muda com o seu ok.'],
  ['Ligue o agente', 'cerca de 30 minutos', 'Você diz o cargo, a cidade, o salário mínimo e o horário. A cada 10 minutos, no horário comercial, ele procura vagas novas, confere se ainda estão abertas e dá uma nota de 0 a 100 para o quanto combinam com você.'],
  ['Confira e envie', 'poucos minutos por dia', 'Quando aparece uma vaga boa, o currículo ajustado e a mensagem já estão escritos, do jeito que o post pediu. Você lê, clica e envia. Às 21h chega a lista do dia: o que foi enviado, quem respondeu e o que depende de você.'],
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className={s.largura}>
      <h2 className={s.titulo}>Como funciona</h2>
      <ol className="mt-8 grid gap-8 lg:grid-cols-3">
        {PASSOS.map(([titulo, tempo, texto], i) => (
          <li key={titulo} className="flex gap-4 lg:block">
            <span className="text-5xl leading-none font-black text-[var(--accent)]" aria-hidden="true">{i + 1}</span>
            <div className="lg:mt-4">
              <h3 className="text-xl font-black">{titulo}</h3>
              <p className="text-sm font-bold text-[var(--accent)]">{tempo}</p>
              <p className="mt-2 leading-relaxed text-[var(--dim)]">{texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
