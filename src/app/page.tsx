import { getServiceHealth } from "@/lib/health";
import { PortfolioApp } from "@/components/PortfolioApp";
import { getImageOverrides } from "@/lib/content";

export default async function HomePage() {
  const health = getServiceHealth();
  const images = await getImageOverrides();
  return <PortfolioApp initialHealth={health} initialImages={images} />;
}
