import { Button } from "@/components/ui/button";
import type { CardDeck } from "@/data/cardDecks";
import { Layers, ShoppingBag } from "lucide-react";

export const CardDeckPromo = ({ deck }: { deck: CardDeck }) => (
  <article className="parchment rounded-sm overflow-hidden max-w-4xl mx-auto flex flex-col md:flex-row group transition-transform hover:-translate-y-0.5 duration-300">
    <div className="relative overflow-hidden bg-muted md:w-2/5 shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[220px]">
      <img
        src={deck.image}
        alt={deck.imageAlt}
        loading="lazy"
        className="w-full h-full object-contain p-4 group-hover:scale-[1.02] transition-transform duration-700"
      />
      <div className="absolute top-3 left-3 px-3 py-1 bg-background/80 backdrop-blur-sm border border-border text-xs uppercase tracking-widest font-semibold text-primary flex items-center gap-1.5">
        <Layers className="h-3 w-3" />
        Card Deck
      </div>
    </div>

    <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
      <h3 className="text-xl md:text-2xl font-bold text-primary leading-tight mb-3">
        {deck.name}
      </h3>
      <p className="text-base text-muted-foreground leading-relaxed mb-6">
        {deck.description}
      </p>
      <div className="ink-divider mb-4 md:max-w-xs" />
      <Button
        asChild
        className="w-full md:w-auto justify-center bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
      >
        <a href={deck.url} target="_blank" rel="noopener noreferrer">
          <ShoppingBag className="h-4 w-4 mr-2" />
          Shop Card Deck — {deck.price}
        </a>
      </Button>
    </div>
  </article>
);