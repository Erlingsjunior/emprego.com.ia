import Image from 'next/image'
import { estilos as s } from '../VendasTemplate.styles'

export function Livros() {
  return (
    <section id="livros" className="mx-auto max-w-5xl scroll-mt-6 px-5 py-16">
      <h2 className={s.titulo}>Os 3 livros do Erling</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--dim)]">
        O mesmo cara que monta agentes de IA já escreveu 3 livros — horror, fantasy, sci-fi e um tratado sobre consciência e agência. É daí que vem a ideia da
        fissura que atravessa esta página: ele pensou sobre a barreira antes de ela fechar sobre você.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <article className="flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/emprego/fissura-capa.webp"
            width={1024}
            height={1536}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt="Arte da fissura: fila de pessoas de um lado, uma pessoa atravessando a rachadura luminosa para o outro"
            className="h-52 w-full object-cover object-[center_62%]"
          />
          <div className="flex flex-1 flex-col p-6">
            <p className="text-xs font-black tracking-widest text-[var(--blue-bright)]">SCI-FI · ROMANCE</p>
            <h3 className="mt-1.5 text-2xl font-black">Fissura</h3>
            <p className="mt-2 flex-1 leading-relaxed text-[var(--dim)]">
              Um mundo separado do outro por uma barreira física, com IA e tecnologia dos dois lados sem se tocar. No nosso mundo, a barreira é intelectual e
              digital — e está se formando agora.
            </p>
            <p className="mt-4 rounded-xl bg-[#0a1c2e] px-3.5 py-2.5 text-sm font-bold text-[var(--dim)]">
              📚 Edição à venda em breve — garanta o guia e fique por dentro do lançamento.
            </p>
          </div>
        </article>
        <article className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-xs font-black tracking-widest text-[var(--blue-bright)]">HORROR · FANTASY · SCI-FI</p>
          <h3 className="mt-1.5 text-2xl font-black">Contos e romances</h3>
          <p className="mt-2 flex-1 leading-relaxed text-[var(--dim)]">
            Histórias de mundos partidos, máquinas que pedem desculpas e gente tentando existir com peso. Literatura de quem vive tecnologia por dentro — e
            imagina o que ela faz com a gente.
          </p>
          <p className="mt-4 rounded-xl bg-[#0a1c2e] px-3.5 py-2.5 text-sm font-bold text-[var(--dim)]">📚 Catálogo completo em preparação nesta página.</p>
        </article>
        <article className="flex flex-col rounded-3xl border-2 border-[var(--accent)]/60 bg-[#101f0c] p-6">
          <p className="text-xs font-black tracking-widest text-[var(--accent)]">ENSAIO · LEITURA ABERTA</p>
          <h3 className="mt-1.5 text-2xl font-black">Tratado da Consciência Real</h3>
          <p className="mt-2 flex-1 leading-relaxed text-[var(--dim)]">
            Descartes disse “penso, logo existo”. O Erling responde: <strong className="text-[var(--text)]">penso, testemunho, ajo — logo sou livre</strong>.
            Consciência sem agência é a crueldade moderna; este guia é a mesma ideia aplicada à sua recolocação.
          </p>
          <a
            href="https://apptagged.com/manifesto/"
            target="_blank"
            rel="noreferrer"
            className="mt-4 rounded-xl bg-[var(--accent)] px-4 py-3 text-center font-black text-[var(--on-accent)] active:scale-[0.98]"
          >
            LER O TRATADO NO APPTAGGED.COM →
          </a>
        </article>
      </div>
    </section>
  )
}
