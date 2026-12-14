import { CategoryPageLayout, CategorySection } from "@/components/CategoryPageLayout";
import { BibleMapCard } from "@/components/BibleMapCard";
import { CardDeckPromo } from "@/components/CardDeckPromo";
import { faithSoulExplorerCardDeck } from "@/data/cardDecks";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { categories } from "@/data/categories";
import { bibleMaps } from "@/data/bibleMaps";
import { lifeOfMaps } from "@/data/lifeOfMaps";
import { usePageSeo } from "@/hooks/usePageSeo";
import { pageMeta } from "@/lib/pageMeta";
import { SHOPIFY_SHOP_URL } from "@/lib/shopLinks";
import { faithRealmItemList } from "@/lib/realmSeoLists";
import { categoryPageSchemas } from "@/lib/structuredData";

const meta = categories.find((c) => c.key === "faith")!;

const Faith = () => {
  usePageSeo(
    pageMeta.faith,
    categoryPageSchemas(
      pageMeta.faith.path,
      pageMeta.faith.title,
      pageMeta.faith.description,
      [
        { name: "Home", path: "/" },
        { name: "Faith", path: "/faith" },
      ],
      faithRealmItemList,
    ),
  );

  return (
    <CategoryPageLayout
      category={meta}
      intro="Scripture-rooted educational discovery world maps and Soul Explorer guides — Creatively Crafted for families and students."
    >
      <CategorySection eyebrow="Soul Explorer Collection" title="Card Deck">
        <p className="text-center text-base md:text-lg text-muted-foreground italic max-w-3xl mx-auto -mt-4 mb-8">
          Hold Scripture in your hands with a printed deck you can shuffle, deal, and study
          alongside your printable study maps.
        </p>
        <CardDeckPromo deck={faithSoulExplorerCardDeck} />
      </CategorySection>

      <CategorySection
        eyebrow="Soul Explorer Collection"
        title="Bible Book Category World Maps"
      >
        <p className="text-center text-base md:text-lg text-muted-foreground italic max-w-3xl mx-auto -mt-6 mb-4">
          Fantasy cartography of Scripture organized by book category — each map paired
          with an Adventure Guide of prompts, missions, and reflections to help readers
          explore the Word.
        </p>
        <p className="text-center text-sm md:text-base text-muted-foreground max-w-3xl mx-auto mb-10">
          Each map includes a{" "}
          <a
            href="https://youtube.com/@maybeecreations"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 hover:text-accent"
          >
            YouTube flyover
          </a>{" "}
          so you can preview the world before purchasing.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {bibleMaps.map((map) => (
            <BibleMapCard key={map.url} map={map} />
          ))}
        </div>
      </CategorySection>

      <CategorySection
        eyebrow="Soul Explorer Collection"
        title="Life Of Bible Character Maps"
      >
        <p className="text-center text-base md:text-lg text-muted-foreground italic max-w-3xl mx-auto -mt-6 mb-10">
          Illustrated journeys through the lives of Scripture&apos;s heroes — each printable
          map paired with a Soul Explorer guidebook for Sunday school, homeschool, and
          family Bible study.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {lifeOfMaps.map((map) => (
            <BibleMapCard key={map.url} map={map} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="ghost" className="text-primary hover:text-accent">
            <a
              href={SHOPIFY_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit the full storefront on Shopify
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </CategorySection>
    </CategoryPageLayout>
  );
};

export default Faith;
