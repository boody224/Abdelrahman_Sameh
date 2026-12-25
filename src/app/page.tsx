import { getServiceHealth } from "@/lib/health";
import { PortfolioApp } from "@/components/PortfolioApp";
import { getImageOverrides, getProjectOverrides } from "@/lib/content";

export default async function HomePage() {
  const health = getServiceHealth();
  const [images, projects] = await Promise.all([
    getImageOverrides(),
    getProjectOverrides(),
  ]);
  return <PortfolioApp initialHealth={health} initialImages={images} initialProjects={projects} />;
}
