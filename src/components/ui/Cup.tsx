export function Cup({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 350 210" aria-hidden="true">
      <ellipse cx="174" cy="171" rx="127" ry="15" fill="var(--ceramic-shade)" opacity=".16" />
      <path d="M236 63c97-31 103 62 9 70" fill="none" stroke="var(--ceramic-shade)" strokeWidth="19" />
      <path d="M238 63c95-27 93 57 8 67" fill="none" stroke="var(--ceramic-base)" strokeWidth="10" />
      <path d="M61 52h192c-3 61-20 99-55 110-17 6-72 6-92-2C79 149 66 110 61 52Z" fill="var(--ceramic-base)" />
      <path d="M84 134c15 21 35 26 70 26h21c26 0 46-6 60-23-11 17-25 30-57 31h-48c-20 0-35-10-46-34Z" fill="var(--ceramic-shade)" />
      <ellipse cx="157" cy="53" rx="97" ry="5" fill="var(--ceramic-rim)" />
      <path d="M76 63c2 34 12 54 28 70" fill="none" stroke="var(--ceramic-glaze)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
