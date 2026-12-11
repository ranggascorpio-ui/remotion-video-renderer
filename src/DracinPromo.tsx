import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface SubtitleCue {
  start: number;
  end: number;
  speaker?: string;
  text: string;
  accent?: string;
}

export interface DracinPromoProps {
  mode?: "kilat" | "standar" | "panjang";
  clip1File: string;
  clip1Frames?: number;
  clip2File?: string;
  clip2Frames?: number;
  hookTitle?: string;
  subtitles?: SubtitleCue[];
  ctaType?: "promo" | "affiliate" | "none";
  showCtaEndCard?: boolean;
  showWatermark?: boolean;
  ctaFrames?: number;
  promoCode?: string;
  siteUrl?: string;
  telegramHandle?: string;
}

const resolveAsset = (src: string) =>
  /^https?:\/\//i.test(src) ? src : staticFile(src);

const SubtitleOverlay: React.FC<{ cues: SubtitleCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const active = cues.find((c) => frame >= c.start && frame <= c.end);
  if (!active || !active.text) return null;
  return (
    <div style={{ position: "absolute", bottom: 250, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <div style={{ backgroundColor: "rgba(10, 10, 18, 0.85)", border: `2px solid ${active.accent || "#fbbf24"}`, borderRadius: 24, padding: "18px 28px", boxShadow: "0 14px 36px rgba(0,0,0,0.68)", maxWidth: 940 }}>
        {active.speaker && (
          <div style={{ fontSize: 23, fontWeight: 900, letterSpacing: 1.2, textTransform: "uppercase", color: active.accent || "#fbbf24", marginBottom: 6 }}>
            {active.speaker}
          </div>
        )}
        <div style={{ fontSize: 38, fontWeight: 800, color: "#ffffff", lineHeight: 1.3 }}>{active.text}</div>
      </div>
    </div>
  );
};

const StudioWatermarkBadge: React.FC = () => (
  <div style={{ position: "absolute", top: 72, right: 42, backgroundColor: "rgba(12, 14, 28, 0.72)", border: "1.5px solid rgba(56, 189, 248, 0.55)", borderRadius: 999, padding: "10px 22px", color: "#e0f2fe", fontSize: 21, fontWeight: 800 }}>
    🎬 Master AI Studio
  </div>
);

export const DracinPromo: React.FC<DracinPromoProps> = ({
  clip1File,
  clip1Frames = 300,
  clip2File = "",
  clip2Frames = 0,
  hookTitle = "",
  subtitles = [],
  ctaType = "promo",
  showCtaEndCard = true,
  showWatermark,
  ctaFrames = 90,
  promoCode = "DRACINVVIP",
  siteUrl = "mastergenerativebot.vercel.app",
  telegramHandle = "@MasterGenerative_bot",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hasClip2 = Boolean(clip2File && clip2Frames > 0);
  const videoTotalFrames = clip1Frames + (hasClip2 ? clip2Frames : 0);
  const showCta = showCtaEndCard !== false && ctaType !== "none" && ctaFrames > 0;
  const showBadge = showWatermark ?? ctaType === "promo";

  return (
    <AbsoluteFill style={{ backgroundColor: "#090812", fontFamily: "sans-serif" }}>
      {clip1File && (
        <Sequence from={0} durationInFrames={clip1Frames}>
          <AbsoluteFill>
            <OffthreadVideo src={resolveAsset(clip1File)} style={{ width: "100%", height: "100%", objectFit: "cover" }} volume={1} />
            {showBadge && <StudioWatermarkBadge />}
            {hookTitle && frame < Math.min(135, clip1Frames) && (
              <div style={{ position: "absolute", top: 160, left: 48, right: 48, backgroundColor: "rgba(9, 8, 18, 0.84)", borderLeft: "8px solid #f59e0b", borderRadius: 18, padding: "18px 26px", opacity: interpolate(frame, [0, 12, Math.max(20, Math.min(115, clip1Frames - 15)), Math.min(135, clip1Frames)], [0, 1, 1, 0], { extrapolateRight: "clamp" }) }}>
                <div style={{ color: "#ffffff", fontSize: 34, fontWeight: 800, lineHeight: 1.25 }}>{hookTitle}</div>
              </div>
            )}
          </AbsoluteFill>
        </Sequence>
      )}
      {hasClip2 && (
        <Sequence from={clip1Frames} durationInFrames={clip2Frames}>
          <AbsoluteFill>
            <OffthreadVideo src={resolveAsset(clip2File)} style={{ width: "100%", height: "100%", objectFit: "cover" }} volume={1} />
            {showBadge && <StudioWatermarkBadge />}
          </AbsoluteFill>
        </Sequence>
      )}
      {subtitles.length > 0 && frame < videoTotalFrames && <SubtitleOverlay cues={subtitles} />}
      {showCta && (
        <Sequence from={videoTotalFrames} durationInFrames={ctaFrames}>
          {ctaType === "affiliate" ? (
            <AffiliateEndCardScene fps={fps} />
          ) : (
            <CtaEndCardScene fps={fps} promoCode={promoCode} siteUrl={siteUrl} telegramHandle={telegramHandle} />
          )}
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

const AffiliateEndCardScene: React.FC<{ fps: number }> = ({ fps }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const pulse = 1 + Math.sin(frame / 4) * 0.04;
  const bounceY = Math.sin(frame / 3) * 14;

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at center, #451a03 0%, #09080f 78%)", padding: "90px 56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", transform: `scale(${0.92 + 0.08 * pop})` }}>
      <div style={{ backgroundColor: "rgba(250, 204, 21, 0.16)", border: "2px solid #facc15", color: "#fde047", fontSize: 26, fontWeight: 900, padding: "12px 30px", borderRadius: 999, marginBottom: 28 }}>
        🔥 PROMO TERBATAS HARI INI
      </div>
      <div style={{ color: "#ffffff", fontSize: 58, fontWeight: 900, lineHeight: 1.15, marginBottom: 22 }}>
        Stok & Ukuran Cepat Habis!
      </div>
      <div style={{ color: "#fef08a", fontSize: 30, fontWeight: 700, marginBottom: 44 }}>
        ✅ Ready Stock • 🚚 Bisa COD • ⚡ Diskon Voucher
      </div>
      <div style={{ width: "100%", background: "linear-gradient(135deg, #facc15 0%, #f59e0b 100%)", borderRadius: 30, padding: "32px 28px", transform: `scale(${pulse})`, boxShadow: "0 22px 55px rgba(250, 204, 21, 0.45)", marginBottom: 46 }}>
        <div style={{ color: "#09080f", fontSize: 48, fontWeight: 900, letterSpacing: 1 }}>
          🛒 KLIK KERANJANG KUNING
        </div>
        <div style={{ color: "#1c1917", fontSize: 25, fontWeight: 800, marginTop: 8 }}>
          Amankan Harga Promo Sebelum Kembali Normal!
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 180, left: 56, right: 56, display: "flex", flexDirection: "column", alignItems: "flex-start", transform: `translateY(${bounceY}px)` }}>
        <div style={{ backgroundColor: "rgba(250, 204, 21, 0.2)", border: "2px solid #facc15", borderRadius: 20, padding: "16px 26px", color: "#fde047", fontSize: 30, fontWeight: 900 }}>
          ↙️ Checkout di Pojok Kiri Bawah!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CtaEndCardScene: React.FC<{ fps: number; promoCode: string; siteUrl: string; telegramHandle: string }> = ({ fps, promoCode, siteUrl, telegramHandle }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const pulse = 1 + Math.sin(frame / 4) * 0.03;

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at center, #1e1b4b 0%, #07060e 80%)", padding: "90px 56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", transform: `scale(${0.9 + 0.1 * pop})` }}>
      <div style={{ backgroundColor: "rgba(34, 211, 238, 0.15)", border: "2px solid #22d3ee", color: "#67e8f9", fontSize: 25, fontWeight: 900, padding: "10px 28px", borderRadius: 999, marginBottom: 26 }}>
        ✨ COBA GRATIS SEKARANG DARI HP
      </div>
      <div style={{ color: "#ffffff", fontSize: 54, fontWeight: 900, lineHeight: 1.18, marginBottom: 38 }}>
        Bikin Video AI Sinematik Tanpa Ribet
      </div>
      <div style={{ width: "100%", backgroundColor: "#141126", border: "2.5px solid #38bdf8", borderRadius: 24, padding: "22px 26px", marginBottom: 20 }}>
        <div style={{ color: "#94a3b8", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>🌐 AKSES WEB STUDIO (GRATIS)</div>
        <div style={{ color: "#38bdf8", fontSize: 36, fontWeight: 900 }}>{siteUrl}</div>
      </div>
      <div style={{ width: "100%", backgroundColor: "#141126", border: "2px solid #64748b", borderRadius: 24, padding: "18px 26px", marginBottom: 32 }}>
        <div style={{ color: "#cbd5e1", fontSize: 30, fontWeight: 800 }}>🤖 Bot Telegram: <span style={{ color: "#ffffff" }}>{telegramHandle}</span></div>
      </div>
      <div style={{ width: "100%", background: "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)", borderRadius: 28, padding: "28px 30px", transform: `scale(${pulse})`, boxShadow: "0 20px 50px rgba(245, 158, 11, 0.45)" }}>
        <div style={{ color: "#090812", fontSize: 24, fontWeight: 900 }}>🎁 KLAIM KREDIT PERCOBAAN GRATIS</div>
        <div style={{ color: "#090812", fontSize: 60, fontWeight: 900, letterSpacing: 3, marginTop: 4 }}>{promoCode}</div>
        <div style={{ color: "#1c1917", fontSize: 22, fontWeight: 800, marginTop: 4 }}>+ Bonus 20% Pembelian Kredit Pertama!</div>
      </div>
    </AbsoluteFill>
  );
};
