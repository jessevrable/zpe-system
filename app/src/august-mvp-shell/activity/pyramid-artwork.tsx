export function PyramidArtwork({ earned, className = "" }: { earned: boolean; className?: string }) {
  return <svg className={`home-v2-pyramid${earned ? " home-v2-pyramid--earned" : ""}${className ? ` ${className}` : ""}`}
    viewBox="0 0 360 320" role="img" aria-label={earned ? "Pyramid earned today" : "Pyramid in progress"}>
    <defs><linearGradient id="home-pyramid-left" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b7d2b0" stopOpacity=".94"/><stop offset=".55" stopColor="#7cab8e" stopOpacity=".88"/><stop offset="1" stopColor="#4f9276" stopOpacity=".88"/></linearGradient><linearGradient id="home-pyramid-right" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8db99a" stopOpacity=".84"/><stop offset="1" stopColor="#477f68" stopOpacity=".84"/></linearGradient></defs>
    <ellipse cx="180" cy="282" rx="132" ry="15" fill="#143b29" opacity=".07" />
    <path d="M180 20 322 242 180 284 38 242Z" fill="#dce8d8" stroke="#a9c2a9" strokeOpacity=".55" />
    <path d="M180 20 38 242 180 284Z" fill="url(#home-pyramid-left)" />
    <path d="M180 20 322 242 180 284Z" fill="url(#home-pyramid-right)" />
    <path d="M180 20V284 M38 242 180 284 322 242" fill="none" stroke="#cfe0c5" strokeOpacity=".7" strokeWidth="1.5" />
    {earned ? <g><circle cx="180" cy="188" r="26" fill="#f5e6b7" stroke="#ad8840" strokeWidth="2" /><path d="m168 188 8 8 17-18" fill="none" stroke="#285943" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
  </svg>;
}
