import { createFileRoute, redirect } from "@tanstack/react-router";
import { joinApplyUrl } from "@/i18n/slideshow-pages";
import { HomeLanding, homeLandingHead } from "@/components/site/HomeLanding";

export const Route = createFileRoute("/fr/")({
  beforeLoad: ({ location }) => { throw redirect({ href: joinApplyUrl("fr", location.searchStr), statusCode: 302 }); },
  head: () => homeLandingHead("fr"),
  component: () => <HomeLanding lang="fr" />,
});
