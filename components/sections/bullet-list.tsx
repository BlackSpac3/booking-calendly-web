export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}
