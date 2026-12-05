/** A titled list of links used in the footer. */
export function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-[13px] font-medium text-ink-3">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-[15px] text-ink-2 transition-colors duration-150 hover:text-ink">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
