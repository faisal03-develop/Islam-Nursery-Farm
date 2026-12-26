import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { HomeView } from "@/views/home";

const { metaTitle, metaText } = getDict("en").home;
export const metadata = pageMeta("en", "/", metaTitle, metaText);

export default function Page() {
  return <HomeView lang="en" />;
}
