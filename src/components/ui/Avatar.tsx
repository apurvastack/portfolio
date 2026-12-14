import { profile } from "@/data/profile";

// Illustrated bust, styled after the owner's resume photo, used until profile.avatar is set.
function Character() {
  return (
    <svg viewBox="0 0 300 320" className="relative h-full w-full" role="img" aria-label={`${profile.name} illustration`}>
      <defs>
        <linearGradient id="av-hair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a3230" /><stop offset="1" stopColor="#1d1214" />
        </linearGradient>
        <radialGradient id="av-skin" cx=".4" cy=".3" r=".85">
          <stop offset="0" stopColor="#fadcc3" /><stop offset="1" stopColor="#efb999" />
        </radialGradient>
        <linearGradient id="av-blazer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3f50" /><stop offset="1" stopColor="#1e212c" />
        </linearGradient>
      </defs>
      {/* hair behind */}
      <path d="M86 130 C72 50 120 18 158 20 C214 22 238 70 220 132 C232 190 236 250 244 300 L56 300 C64 250 74 190 86 130 Z" fill="url(#av-hair)" />
      {/* neck */}
      <path d="M128 184 h44 v46 q-22 26 -44 0 z" fill="#e6b08f" />
      {/* blazer + top */}
      <path d="M14 320 C14 254 70 226 150 226 C230 226 286 254 286 320 Z" fill="url(#av-blazer)" />
      <path d="M114 228 L150 272 L186 228 Q150 214 114 228 Z" fill="#f6f6fb" />
      <path d="M114 228 L92 304 L132 264 Z" fill="#171a23" /><path d="M186 228 L208 304 L168 264 Z" fill="#171a23" />
      {/* head */}
      <ellipse cx="150" cy="138" rx="54" ry="64" fill="url(#av-skin)" />
      {/* hair top with side part */}
      <path d="M94 140 C86 72 122 42 156 44 C202 46 216 92 206 140 C200 106 182 86 158 82 C134 80 110 104 94 140 Z" fill="url(#av-hair)" />
      <path d="M104 116 C122 68 168 62 204 100 C176 82 138 86 104 116 Z" fill="url(#av-hair)" />
      <path d="M128 48 C132 68 122 92 106 112" stroke="#6b4a44" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".7" />
      {/* long front locks */}
      <path d="M96 130 C82 180 88 240 74 296 C98 284 110 252 112 214 C114 180 108 150 96 130 Z" fill="url(#av-hair)" />
      <path d="M204 130 C218 180 212 240 226 296 C202 284 190 252 188 214 C186 180 192 150 204 130 Z" fill="url(#av-hair)" />
      {/* face */}
      <path d="M112 133 q15 -9 30 -1" stroke="#2a1a18" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M158 132 q15 -8 30 1" stroke="#2a1a18" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <ellipse cx="127" cy="148" rx="6.5" ry="7.5" fill="#2a1a18" /><ellipse cx="173" cy="148" rx="6.5" ry="7.5" fill="#2a1a18" />
      <path d="M118 142 q9 -7 18 0" stroke="#1a0f0e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M164 142 q9 -7 18 0" stroke="#1a0f0e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="129" cy="145" r="2.2" fill="#fff" /><circle cx="175" cy="145" r="2.2" fill="#fff" />
      <circle cx="113" cy="172" r="10" fill="#ff8aa5" opacity=".3" /><circle cx="187" cy="172" r="10" fill="#ff8aa5" opacity=".3" />
      <path d="M147 154 q4 12 -2 16 q6 2 12 0" stroke="#c98a63" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M129 177 Q150 197 171 177 Q150 184 129 177 Z" fill="#c62d46" stroke="#a01f35" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M134 179 Q150 190 166 179" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".55" />
    </svg>
  );
}

export default function Avatar({ size = 280 }: { size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div className="absolute inset-4 rounded-full bg-accent/50 blur-[70px]" />
      {profile.avatar ? (
        <div className="relative h-full w-full rounded-full bg-gradient-to-br from-blue via-accent to-accent2 p-[3px] shadow-[0_0_60px_rgba(168,85,247,.45)]">
          <div className="h-full w-full overflow-hidden rounded-full bg-[#ddd6fe]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover object-[50%_20%] mix-blend-multiply" />
          </div>
        </div>
      ) : (
        <Character />
      )}
    </div>
  );
}
