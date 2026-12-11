import { createFileRoute, redirect } from "@tanstack/react-router";
import { joinApplyUrl } from "@/i18n/slideshow-pages";
import { HomeLanding } from "@/components/site/HomeLanding";

export const Route = createFileRoute("/")({
  beforeLoad: ({ location }) => { throw redirect({ href: joinApplyUrl(null, location.searchStr), statusCode: 302 }); },
  head: () => ({
    meta: [
      { title: "Vik Studios — apps people love" },
      { name: "description", content: "Vik Studios makes Sophia, the general-knowledge app, and works with creators all over the world." },
      { property: "og:title", content: "Vik Studios — apps people love" },
      { property: "og:description", content: "Vik Studios makes Sophia, the general-knowledge app, and works with creators all over the world." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <HomeLanding lang="en" />,
});
