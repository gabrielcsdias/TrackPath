import Link from "next/link"

const NotFound = () => {
  return (
    <div className="flex flex-1 items-center justify-center px-6 h-full">
      <div className="max-w-md w-full text-center flex flex-col gap-6">
        <h1 className="text-6xl font-bold text-primary">404</h1>

        <div className="space-y-2">
          <h2 className="text-xl font-medium">Página não encontrada</h2>
          <p className="text-sm text-foreground-secondary">
            O conteúdo que você tentou acessar não existe ou foi removido.
          </p>
        </div>

        <div className="flex justify-center gap-3">
          <Link
            href="/"
            className="bg-primary text-background font-medium px-6 py-2 rounded-full transition-opacity hover:opacity-90"
          >
            Voltar para o início
          </Link>

          <Link
            href="/library"
            className="border border-border text-foreground px-6 py-2 rounded-full transition-colors hover:bg-background-secondary"
          >
            Ir para a biblioteca
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound