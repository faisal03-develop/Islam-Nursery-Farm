import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { HomeView } from "@/views/home";

const { metaTitle, metaText } = getDict("ur").home;
export const metadata = pageMeta("ur", "/", metaTitle, metaText);

export default function Page() {
  return <HomeView lang="ur" />;
}
