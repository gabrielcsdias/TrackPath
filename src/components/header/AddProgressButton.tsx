import { Plus } from 'lucide-react'

export const AddProgressButton = () => {
  return (
    <div>
      <button className="bg-primary border border-border rounded-full w-10 h-10 flex items-center justify-center relative cursor-pointer">
          <Plus color="#121212" strokeWidth={2.5} />
      </button>
    </div>
  )
}
