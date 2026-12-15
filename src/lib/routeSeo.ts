import { homeFaqs } from "@/data/faqs";
import { getStoryBySlug, getStoryDescription, stories } from "@/data/stories";
import { pageMeta, SITE_NAME, type PageMeta } from "@/lib/pageMeta";
import {
  faithRealmItemList,
  farlandsRealmItemList,
  freedomRealmItemList,
  frontierRealmItemList,
  futureRealmItemList,
} from "@/lib/realmSeoLists";
import {
  categoryPageSchemas,
  homePageSchemasWithFaq,
  staticPageSchemas,
  storiesIndexSchemas,
  storyPageSchemas,
} from "@/lib/structuredData";

export interface RouteSeo {
  meta: PageMeta;
  schema: Record<string, unknown> | null;
}

const faithBreadcrumb = [
  { name: "Home", path: "/" },
  { name: "Faith", path: "/faith" },
];

const freedomBreadcrumb = [
  { name: "Home", path: "/" },
  { name: "Freedom", path: "/freedom" },
];

const frontierBreadcrumb = [
  { name: "Home", path: "/" },
  { name: "Frontier", path: "/frontier" },
];

const farlandsBreadcrumb = [
  { name: "Home", path: "/" },
  { name: "Farlands", path: "/farlands" },
];

const futureBreadcrumb = [
  { name: "Home", path: "/" },
  { name: "Future", path: "/future" },
];

function staticRoutes(): Record<string, RouteSeo> {
  return {
    "/": {
      meta: pageMeta.home,
      schema: homePageSchemasWithFaq(homeFaqs),
    },
    "/faith": {
      meta: pageMeta.faith,
      schema: categoryPageSchemas(
        pageMeta.faith.path,
        pageMeta.faith.title,
        pageMeta.faith.description,
        faithBreadcrumb,
        faithRealmItemList,
      ),
    },
    "/freedom": {
      meta: pageMeta.freedom,
      schema: categoryPageSchemas(
        pageMeta.freedom.path,
        pageMeta.freedom.title,
        pageMeta.freedom.description,
        freedomBreadcrumb,
        freedomRealmItemList,
      ),
    },
    "/frontier": {
      meta: pageMeta.frontier,
      schema: categoryPageSchemas(
        pageMeta.frontier.path,
        pageMeta.frontier.title,
        pageMeta.frontier.description,
        frontierBreadcrumb,
        frontierRealmItemList,
      ),
    },
    "/farlands": {
      meta: pageMeta.farlands,
      schema: categoryPageSchemas(
        pageMeta.farlands.path,
        pageMeta.farlands.title,
        pageMeta.farlands.description,
        farlandsBreadcrumb,
        farlandsRealmItemList,
      ),
    },
    "/future": {
      meta: pageMeta.future,
      schema: categoryPageSchemas(
        pageMeta.future.path,
        pageMeta.future.title,
        pageMeta.future.description,
        futureBreadcrumb,
        futureRealmItemList,
      ),
    },
    "/stories": {
      meta: pageMeta.stories,
      schema: storiesIndexSchemas(),
    },
    "/request-a-map": {
      meta: pageMeta.requestMap,
      schema: staticPageSchemas(
        pageMeta.requestMap.path,
        pageMeta.requestMap.title,
        pageMeta.requestMap.description,
        "Request a Map",
      ),
    },
    "/privacy": {
      meta: pageMeta.privacy,
      schema: staticPageSchemas(
        pageMeta.privacy.path,
        pageMeta.privacy.title,
        pageMeta.privacy.description,
        "Privacy Policy",
      ),
    },
    "/terms": {
      meta: pageMeta.terms,
      schema: staticPageSchemas(
        pageMeta.terms.path,
        pageMeta.terms.title,
        pageMeta.terms.description,
        "Terms of Service",
      ),
    },
    "/refund": {
      meta: pageMeta.refund,
      schema: staticPageSchemas(
        pageMeta.refund.path,
        pageMeta.refund.title,
        pageMeta.refund.description,
        "Refund Policy",
      ),
    },
    "/shipping": {
      meta: pageMeta.shipping,
      schema: staticPageSchemas(
        pageMeta.shipping.path,
        pageMeta.shipping.title,
        pageMeta.shipping.description,
        "Shipping Policy",
      ),
    },
    "/contact": {
      meta: pageMeta.contact,
      schema: staticPageSchemas(
        pageMeta.contact.path,
        pageMeta.contact.title,
        pageMeta.contact.description,
        "Contact",
      ),
    },
    "/sitemap": {
      meta: pageMeta.sitemap,
      schema: staticPageSchemas(
        pageMeta.sitemap.path,
        pageMeta.sitemap.title,
        pageMeta.sitemap.description,
        "Sitemap",
      ),
    },
    "/jesus-wept": {
      meta: pageMeta.jesusWept,
      schema: staticPageSchemas(
        pageMeta.jesusWept.path,
        pageMeta.jesusWept.title,
        pageMeta.jesusWept.description,
        "Jesus Wept",
      ),
    },
    "/jesus-wept/support": {
      meta: pageMeta.jesusWeptSupport,
      schema: staticPageSchemas(
        pageMeta.jesusWeptSupport.path,
        pageMeta.jesusWeptSupport.title,
        pageMeta.jesusWeptSupport.description,
        "Jesus Wept Support",
      ),
    },
    "/intellicity": {
      meta: pageMeta.intellicity,
      schema: staticPageSchemas(
        pageMeta.intellicity.path,
        pageMeta.intellicity.title,
        pageMeta.intellicity.description,
        "Intellicity",
      ),
    },
    "/snackers": {
      meta: pageMeta.snackers,
      schema: staticPageSchemas(
        pageMeta.snackers.path,
        pageMeta.snackers.title,
        pageMeta.snackers.description,
        "Snackers",
      ),
    },
  };
}

export function getAllPrerenderPaths(): string[] {
  const paths = Object.keys(staticRoutes());
  for (const story of stories) {
    paths.push(`/stories/${story.slug}`);
  }
  return paths;
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = pathname === "" ? "/" : pathname.replace(/\/$/, "") || "/";
  const staticRoute = staticRoutes()[normalized];
  if (staticRoute) {
    return staticRoute;
  }

  const storyMatch = /^\/stories\/([^/]+)$/.exec(normalized);
  if (storyMatch) {
    const story = getStoryBySlug(storyMatch[1]);
    if (story) {
      return {
        meta: {
          title: `${story.title} — Stories | ${SITE_NAME}`,
          description: getStoryDescription(story),
          path: `/stories/${story.slug}`,
          type: "article",
          publishedTime: story.publishedAt,
          modifiedTime: story.publishedAt,
          image: story.image,
          imageAlt: story.title,
        },
        schema: storyPageSchemas(story),
      };
    }
  }

  return {
    meta: { ...pageMeta.notFound, path: normalized },
    schema: null,
  };
}