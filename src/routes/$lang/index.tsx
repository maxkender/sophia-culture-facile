import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { HomeLanding, homeLandingHead } from "@/components/site/HomeLanding";
import { findSlideshowLanguage, joinApplyUrl } from "@/i18n/slideshow-pages";

/** Mini landing at /{urlCode} for every poster language (same list as the slideshow pages); /en and /fr have their own routes. */
export const Route = createFileRoute("/$lang/")({
  beforeLoad: ({ params, location }) => {
    const language = findSlideshowLanguage(params.lang);
    if (!language) throw notFound();
    throw redirect({ href: joinApplyUrl(language.code, location.searchStr), statusCode: 302 });
  },
  head: ({ params }) => (findSlideshowLanguage(params.lang) ? homeLandingHead(params.lang) : { meta: [{ title: "Not found — Vik Studios" }, { name: "robots", content: "noindex" }] }),
  component: LangHome,
});

function LangHome() {
  const { lang } = Route.useParams();
  return <HomeLanding lang={lang} />;
}
