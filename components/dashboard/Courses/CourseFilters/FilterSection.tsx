export default function FilterSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">{title}</h3>

      <div className="space-y-3">
        {children}
      </div>
    </div>
  )
}
