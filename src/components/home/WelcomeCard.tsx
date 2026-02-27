import { Play } from 'lucide-react'

export const WelcomeCard = () => {
  return (
    <div className="bg-background-secondary rounded-4xl border border-border p-8 flex flex-col gap-2 w-2/3">
      <h1 className="text-3xl font-bold">Olá Gabriel! 👋</h1>
      <p className="text-foreground-secondary">
        Você está indo muito bem! Completou 3 itens esta semana. <br />
        Continue assim para atingir sua meta mensal.
      </p>
      <div className="flex gap-4 mt-4">
        <button className="bg-primary border border-border rounded-full px-4 py-2 text-black flex items-center gap-2 font-medium shadow-[0_0_20px_rgba(210,248,101,0.1)] cursor-pointer">
          <Play fill="#000000" size={15} />
          Continuar Assistindo
        </button>
        <button className="bg-border border border-foreground text-foreground rounded-full px-4 py-2 cursor-pointer">
          Ver Relatório
        </button>
      </div>
    </div>
  )
}
