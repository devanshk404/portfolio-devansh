import { siteConfig } from "@/config/site";
import { BackgroundParticles } from "@/components/BackgroundParticles";

// The moving white dots are constant across versions (see AGENTS.md). The colour behind them can change.
export function PortfolioBackground() {
  return (
    <div className="portfolio-background" aria-hidden="true">
      {siteConfig.backgroundAsset ? (
        <div
          className="background-asset"
          style={{ backgroundImage: `url(${siteConfig.backgroundAsset})` }}
        />
      ) : (
        <BackgroundParticles />
      )}
    </div>
  );
}
