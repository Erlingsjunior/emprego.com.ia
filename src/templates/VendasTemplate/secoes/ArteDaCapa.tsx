import Image from 'next/image'

export function ArteDaCapa() {
  return (
    <div className="relative aspect-[9/14] max-h-[560px] w-full overflow-hidden rounded-3xl border border-[var(--border)]">
      <Image
        src="/emprego/fissura-capa.webp"
        alt="Ilustração: uma fissura luminosa separa a fila de quem espera da pessoa que atravessa para o lado das oportunidades"
        fill
        sizes="(min-width: 1024px) 340px, 100vw"
        className="object-cover object-[center_62%]"
      />
    </div>
  )
}
