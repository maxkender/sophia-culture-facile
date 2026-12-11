import { createFileRoute, redirect } from "@tanstack/react-router";
import { joinApplyUrl } from "@/i18n/slideshow-pages";
import { HomeLanding, homeLandingHead } from "@/components/site/HomeLanding";

export const Route = createFileRoute("/en/")({
  beforeLoad: ({ location }) => { throw redirect({ href: joinApplyUrl("en", location.searchStr), statusCode: 302 }); },
  head: () => homeLandingHead("en"),
  component: () => <HomeLanding lang="en" />,
});
