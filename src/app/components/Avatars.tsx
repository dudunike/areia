/* Avatares SVG ilustrados — estilo retrato realista simplificado */

function AvatarBase({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="60" fill={bg} />
      {children}
    </svg>
  );
}

/* João S. — Engenheiro Civil, ~35 anos, pele morena clara, cabelo escuro curto, camisa social */
export function AvatarJoao() {
  return (
    <AvatarBase bg="#1B4F72">
      {/* corpo / ombros */}
      <path d="M10 120 Q14 90 40 84 L60 90 L80 84 Q106 90 110 120Z" fill="#2E86C1" />
      {/* colarinho branco */}
      <path d="M50 84 L60 94 L70 84 L66 80 L60 88 L54 80Z" fill="#FAFAFA" />
      {/* pescoço */}
      <rect x="53" y="72" width="14" height="14" rx="6" fill="#C68A5E" />
      {/* rosto */}
      <ellipse cx="60" cy="54" rx="26" ry="28" fill="#C68A5E" />
      {/* cabelo */}
      <path d="M34 50 Q36 26 60 24 Q84 26 86 50 Q80 30 60 29 Q40 30 34 50Z" fill="#1A0800" />
      <ellipse cx="60" cy="27" rx="26" ry="7" fill="#1A0800" />
      {/* orelhas */}
      <ellipse cx="34" cy="55" rx="4" ry="5.5" fill="#C0804A" />
      <ellipse cx="86" cy="55" rx="4" ry="5.5" fill="#C0804A" />
      {/* sobrancelhas */}
      <path d="M44 44 Q50 41 56 44" stroke="#1A0800" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M64 44 Q70 41 76 44" stroke="#1A0800" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* olhos */}
      <ellipse cx="50" cy="52" rx="5" ry="5.5" fill="#1A0800" />
      <ellipse cx="70" cy="52" rx="5" ry="5.5" fill="#1A0800" />
      <circle cx="51.5" cy="50.5" r="1.8" fill="white" opacity="0.85" />
      <circle cx="71.5" cy="50.5" r="1.8" fill="white" opacity="0.85" />
      {/* nariz */}
      <path d="M57 57 Q55 63 60 64 Q65 63 63 57" fill="#B07848" />
      {/* boca — sorriso */}
      <path d="M50 70 Q60 77 70 70" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M51 70 Q60 75 69 70" fill="#E88080" opacity="0.4" />
    </AvatarBase>
  );
}

/* Marcos O. — Pedreiro autônomo, ~42 anos, pele negra, capacete laranja de obra */
export function AvatarMarcos() {
  return (
    <AvatarBase bg="#7D3C00">
      {/* corpo / colete de obra laranja */}
      <path d="M10 120 Q14 88 38 82 L60 88 L82 82 Q106 88 110 120Z" fill="#E67E22" />
      {/* listras refletivas */}
      <path d="M18 102 Q60 98 102 102" stroke="#FAFAFA" strokeWidth="3" opacity="0.6" />
      <path d="M20 110 Q60 106 100 110" stroke="#FAFAFA" strokeWidth="3" opacity="0.6" />
      {/* camiseta escura por baixo */}
      <path d="M46 82 L60 90 L74 82 L70 78 L60 86 L50 78Z" fill="#2C2C2C" />
      {/* pescoço */}
      <rect x="53" y="70" width="14" height="14" rx="6" fill="#7D4E2A" />
      {/* rosto */}
      <ellipse cx="60" cy="52" rx="25" ry="27" fill="#7D4E2A" />
      {/* capacete de obra laranja */}
      <ellipse cx="60" cy="30" rx="30" ry="10" fill="#E67E22" />
      <rect x="30" y="26" width="60" height="12" rx="6" fill="#E67E22" />
      <ellipse cx="60" cy="26" rx="24" ry="9" fill="#F39C12" />
      {/* aba do capacete */}
      <path d="M26 36 Q60 40 94 36 Q94 40 60 44 Q26 40 26 36Z" fill="#E67E22" />
      {/* orelhas */}
      <ellipse cx="35" cy="54" rx="4" ry="5" fill="#6B3F1F" />
      <ellipse cx="85" cy="54" rx="4" ry="5" fill="#6B3F1F" />
      {/* sobrancelhas */}
      <path d="M44 43 Q50 40 56 43" stroke="#1A0800" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M64 43 Q70 40 76 43" stroke="#1A0800" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* olhos */}
      <ellipse cx="50" cy="51" rx="5" ry="5.5" fill="#1A0800" />
      <ellipse cx="70" cy="51" rx="5" ry="5.5" fill="#1A0800" />
      <circle cx="51.5" cy="49.5" r="1.8" fill="white" opacity="0.9" />
      <circle cx="71.5" cy="49.5" r="1.8" fill="white" opacity="0.9" />
      {/* nariz */}
      <path d="M56 56 Q54 62 60 63 Q66 62 64 56" fill="#6B3F1F" />
      {/* boca / sorriso amplo */}
      <path d="M48 68 Q60 76 72 68" stroke="#1A0800" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M49 68 Q60 74 71 68" fill="#C06060" opacity="0.5" />
      {/* dentes */}
      <rect x="53" y="68" width="14" height="5" rx="2" fill="white" opacity="0.85" />
    </AvatarBase>
  );
}

/* Ana Paula C. — Construtora / empresária, ~37 anos, pele morena, cabelo liso preso */
export function AvatarAnaPaula() {
  return (
    <AvatarBase bg="#1A5276">
      {/* corpo / blusa social */}
      <path d="M10 120 Q14 90 38 84 L60 92 L82 84 Q106 90 110 120Z" fill="#2980B9" />
      {/* gola da blusa */}
      <path d="M50 84 L60 94 L70 84 L67 80 L60 90 L53 80Z" fill="#FAFAFA" />
      {/* pescoço */}
      <rect x="53" y="72" width="14" height="14" rx="6" fill="#C4915A" />
      {/* rosto */}
      <ellipse cx="60" cy="53" rx="25" ry="27" fill="#C4915A" />
      {/* cabelo — coque arrumado */}
      <path d="M35 50 Q37 26 60 23 Q83 26 85 50 Q79 28 60 27 Q41 28 35 50Z" fill="#2C1A06" />
      <ellipse cx="60" cy="25" rx="25" ry="8" fill="#2C1A06" />
      {/* mechas laterais */}
      <path d="M35 40 Q32 50 34 60" stroke="#2C1A06" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M85 40 Q88 50 86 60" stroke="#2C1A06" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* coque */}
      <ellipse cx="60" cy="22" rx="12" ry="8" fill="#3D2408" />
      {/* orelhas */}
      <ellipse cx="35" cy="54" rx="4" ry="5" fill="#B07840" />
      <ellipse cx="85" cy="54" rx="4" ry="5" fill="#B07840" />
      {/* brinco pequeno */}
      <circle cx="35" cy="60" r="2.5" fill="#E2A732" />
      <circle cx="85" cy="60" r="2.5" fill="#E2A732" />
      {/* sobrancelhas finas */}
      <path d="M44 43 Q50 40 56 43" stroke="#2C1A06" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M64 43 Q70 40 76 43" stroke="#2C1A06" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* olhos com cílios */}
      <ellipse cx="50" cy="51" rx="5" ry="5.5" fill="#2C1A06" />
      <ellipse cx="70" cy="51" rx="5" ry="5.5" fill="#2C1A06" />
      <circle cx="51.5" cy="49.5" r="1.8" fill="white" opacity="0.9" />
      <circle cx="71.5" cy="49.5" r="1.8" fill="white" opacity="0.9" />
      {/* nariz delicado */}
      <path d="M58 57 Q57 62 60 63 Q63 62 62 57" fill="#A8703A" />
      {/* sorriso */}
      <path d="M50 69 Q60 76 70 69" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M51 69 Q60 74 69 69" fill="#E07070" opacity="0.5" />
      {/* batom sutil */}
      <path d="M50 69 Q60 73 70 69 Q68 67 60 67 Q52 67 50 69Z" fill="#C0504A" opacity="0.6" />
    </AvatarBase>
  );
}

/* Roberto S. — Mestre de obras, ~48 anos, pele média, boné de obra, bigode */
export function AvatarRoberto() {
  return (
    <AvatarBase bg="#1E4D2B">
      {/* corpo / camisa xadrez de trabalho */}
      <path d="M10 120 Q14 88 38 82 L60 88 L82 82 Q106 88 110 120Z" fill="#6D4C41" />
      {/* padrão xadrez */}
      <path d="M38 82 L60 88 L82 82" stroke="#8D6E63" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M24 96 Q60 92 96 96" stroke="#8D6E63" strokeWidth="4" opacity="0.5" />
      <path d="M20 106 Q60 102 100 106" stroke="#8D6E63" strokeWidth="4" opacity="0.5" />
      {/* bolso na camisa */}
      <rect x="36" y="86" width="10" height="10" rx="2" fill="#5D4037" opacity="0.7" />
      {/* pescoço */}
      <rect x="53" y="70" width="14" height="14" rx="6" fill="#A07040" />
      {/* rosto */}
      <ellipse cx="60" cy="52" rx="26" ry="27" fill="#A07040" />
      {/* cabelo grisalho curto */}
      <path d="M34 46 Q36 24 60 22 Q84 24 86 46 Q80 26 60 25 Q40 26 34 46Z" fill="#5A5A5A" />
      <ellipse cx="60" cy="25" rx="26" ry="8" fill="#5A5A5A" />
      {/* boné de trabalho */}
      <ellipse cx="60" cy="25" rx="28" ry="9" fill="#2C3E50" />
      <rect x="32" y="20" width="56" height="12" rx="8" fill="#2C3E50" />
      {/* aba do boné */}
      <path d="M32 32 Q60 36 90 30 L88 36 Q60 42 32 36Z" fill="#1A252F" />
      {/* logo boné */}
      <circle cx="60" cy="25" r="5" fill="#E2A732" opacity="0.8" />
      {/* orelhas */}
      <ellipse cx="34" cy="54" rx="4" ry="5" fill="#8B6030" />
      <ellipse cx="86" cy="54" rx="4" ry="5" fill="#8B6030" />
      {/* sobrancelhas grossas grisalhas */}
      <path d="M43 44 Q49 41 56 44" stroke="#4A4A4A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M64 44 Q70 41 76 44" stroke="#4A4A4A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {/* olhos experientes */}
      <ellipse cx="50" cy="52" rx="5" ry="5" fill="#2C1A00" />
      <ellipse cx="70" cy="52" rx="5" ry="5" fill="#2C1A00" />
      <circle cx="51.5" cy="50.5" r="1.8" fill="white" opacity="0.85" />
      <circle cx="71.5" cy="50.5" r="1.8" fill="white" opacity="0.85" />
      {/* linhas de expressão (olhos) */}
      <path d="M44 47 Q50 45 56 47" stroke="#8B6030" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M64 47 Q70 45 76 47" stroke="#8B6030" strokeWidth="1" fill="none" opacity="0.5" />
      {/* nariz largo */}
      <path d="M56 57 Q53 64 60 65 Q67 64 64 57" fill="#8B6030" />
      {/* bigode grisalho */}
      <path d="M47 68 Q54 65 60 67 Q66 65 73 68" fill="#6A6A6A" />
      <path d="M47 68 Q54 66 60 68 Q66 66 73 68 Q73 72 60 72 Q47 72 47 68Z" fill="#5A5A5A" opacity="0.9" />
      {/* boca abaixo do bigode */}
      <path d="M52 73 Q60 78 68 73" stroke="#5A3A1A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </AvatarBase>
  );
}
