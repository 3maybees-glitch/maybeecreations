import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { StoryBlock } from "@/data/stories";
import type { FaqItem } from "@/lib/structuredData";
import { StoryInlineText } from "@/lib/storyRichText";

interface Props {
  blocks: StoryBlock[];
  faq?: FaqItem[];
}

export const StoryBody = ({ blocks, faq }: Props) => {
  const faqItems =
    faq ??
    blocks
      .filter((b): b is Extract<StoryBlock, { type: "faq" }> => b.type === "faq")
      .map((b) => ({ question: b.question, answer: b.answer }));

  const renderBlocks = blocks.filter((b) => b.type !== "faq");

  return (
  <>
    <div className="prose prose-stone prose-lg max-w-none prose-headings:font-display prose-headings:text-primary prose-p:text-foreground/90 prose-p:leading-relaxed prose-a:text-accent prose-li:text-foreground/90">
      {renderBlocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case "heading":
            if (block.level === 3) {
              return (
                <h3 key={key} className="text-xl font-display text-primary mt-8 mb-3">
                  <StoryInlineText text={block.text} />
                </h3>
              );
            }
            return (
              <h2 key={key} className="text-2xl md:text-3xl font-display text-primary mt-10 mb-4 first:mt-0">
                <StoryInlineText text={block.text} />
              </h2>
            );
          case "paragraph":
            return (
              <p key={key}>
                <StoryInlineText text={block.text} />
              </p>
            );
          case "list":
            if (block.ordered) {
              return (
                <ol key={key}>
                  {block.items.map((item) => (
                    <li key={item.slice(0, 40)}>
                      <StoryInlineText text={item} />
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={key}>
                {block.items.map((item) => (
                  <li key={item.slice(0, 40)}>
                    <StoryInlineText text={item} />
                  </li>
                ))}
              </ul>
            );
          default:
            return null;
        }
      })}
    </div>

    {faqItems.length > 0 && (
      <div className="mt-10 not-prose">
        <Accordion type="single" collapsible className="w-full border-t border-border">
          {faqItems.map((item, faqIndex) => (
            <AccordionItem key={item.question} value={`story-faq-${faqIndex}`}>
              <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-primary hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/90 leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    )}
  </>
  );
};