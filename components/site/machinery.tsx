import Image from "next/image";
import { machinery, type MachineItem } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ImageReveal, Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/** One machine (or capacity type): name, optional process label, short description. */
function MachineRow({ item }: { item: MachineItem }) {
  return (
    <li className="border-b border-ink/12 py-5 first:pt-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h4 className="text-lg font-medium">{item.name}</h4>
        {item.process ? (
          <span className="eyebrow border border-ink/25 px-2 py-0.5 text-ink/70">{item.process}</span>
        ) : null}
      </div>
      <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink/70">{item.description}</p>
    </li>
  );
}

export function Machinery() {
  return (
    <section
      id="machinery"
      aria-labelledby="machinery-title"
      className="bg-paper text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <SectionHeading
          id="machinery-title"
          label="Our machineries"
          title="Process capacity, through partners."
        >
          Knitting, washing and heat setting, dyeing, and brushing and raising
          are carried out through outsourcing partners.
        </SectionHeading>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {machinery.map((group, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={group.key}
                aria-labelledby={`machinery-${group.key}`}
                className="grid gap-8 md:grid-cols-12 md:gap-10"
              >
                <ImageReveal
                  className={cn(
                    "relative aspect-[16/10] bg-ink md:col-span-6",
                    flip && "md:order-2",
                  )}
                >
                  <Image
                    src={group.image}
                    alt={group.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </ImageReveal>

                <div className={cn("flex flex-col md:col-span-6", flip ? "md:pr-6" : "md:pl-6")}>
                  <Reveal>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
                      <h3
                        id={`machinery-${group.key}`}
                        className="display text-[clamp(1.45rem,2.4vw,2.1rem)]"
                      >
                        {group.title}
                      </h3>
                    </div>
                  </Reveal>

                  <Reveal delay={0.1} className="mt-6">
                    <ul>
                      {group.items.map((item) => (
                        <MachineRow key={item.name} item={item} />
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
