import React from "react";
import { Composition } from "remotion";
import { DracinPromo, DracinPromoProps } from "./DracinPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DracinPromo"
      component={DracinPromo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      calculateMetadata={({ props }) => {
        const c1 = props.clip1Frames || 300;
        const c2 = props.clip2File && props.clip2Frames ? props.clip2Frames : 0;
        const noCta = props.showCtaEndCard === false || props.ctaType === "none";
        const cta = noCta ? 0 : (props.ctaFrames ?? 90);
        return { durationInFrames: Math.min(1800, Math.max(90, c1 + c2 + cta)), fps: 30, width: 1080, height: 1920 };
      }}
      defaultProps={{
        mode: "standar",
        clip1File: "",
        clip1Frames: 300,
        clip2File: "",
        clip2Frames: 0,
        hookTitle: "",
        subtitles: [],
        ctaType: "promo",
        showCtaEndCard: true,
        showWatermark: true,
        ctaFrames: 90,
        promoCode: "DRACINVVIP",
        siteUrl: "mastergenerativebot.vercel.app",
        telegramHandle: "@MasterGenerative_bot",
      } satisfies DracinPromoProps}
    />
  );
};
