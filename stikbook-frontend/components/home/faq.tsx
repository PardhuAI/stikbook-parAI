"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FAQ } from "@/lib/content/faq";
import { SITE } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <SectionHeading
        align="center"
        eyebrow="FAQ"
        title="Questions, answered."
        description={`If you have a question we haven't covered, email ${SITE.email}.`}
      />

      <div className="mx-auto mt-12 max-w-2xl divide-y divide-border rounded-md border border-border bg-surface">
        {FAQ.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-heading text-base font-semibold text-ink">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-ink-muted transition-transform",
                    open && "rotate-180"
                  )}
                />
              </button>
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-trigger-${i}`}
                hidden={!open}
                className="px-5 pb-5 text-sm text-ink-muted"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
