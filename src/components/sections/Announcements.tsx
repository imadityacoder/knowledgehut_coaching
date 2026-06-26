"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Phone, MessageCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { BRAND } from "@/lib/site";

const ANNOUNCEMENTS = [
  {
    id: "girls-scholarship",
    title: "50% Off Monthly Fees for Girls",
    subtitle: "Empowering female education with academic coaching & IT skills",
    image: "/images/offer_discount_50.jpg",
    badge: "Special Scheme",
    badgeColor: "bg-confidence/10 text-confidence border-confidence/30",
    whatsappText: "Hi The Knowledge Hut, I would like to enquire about the 50% discount for girls and the free computer classes.",
    highlights: [
      "50% Off Monthly Fees for all girl students",
      "Applicable for CBSE, ICSE, and BSEB boards",
      "Bonus: Free computer coaching classes included",
      "Individual guidance and small batch format"
    ],
    description: "In our effort to support and encourage female literacy and skill development, The Knowledge Hut offers a flat 50% discount on monthly coaching fees for all girls, along with fully complimentary basic computer application training."
  },
  {
    id: "arts-admission",
    title: "11th & 12th Arts Stream Batches",
    subtitle: "Board preparation and conceptual learning for Senior Secondary",
    image: "/images/arts_classes_enroll.jpg",
    badge: "Admissions Open",
    badgeColor: "bg-brand/10 text-brand border-brand/30",
    whatsappText: "Hi The Knowledge Hut, I would like to know more details about 11th & 12th Arts stream coaching classes.",
    highlights: [
      "Expert coaching for Class 11 & 12 Arts stream",
      "Comprehensive syllabus coverage (History, Civics, Sociology, etc.)",
      "Board exam planning and answer writing practice",
      "Regular testing and personal guidance"
    ],
    description: "New enrollment batches are now open for Senior Secondary Arts students. With board exams demanding conceptual clarity and structured writing, our expert faculty guides students step-by-step to maximize their results."
  }
];

export function Announcements() {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <section
      id="announcements"
      className="relative overflow-hidden bg-surface section-y border-t border-border/40"
    >
      {/* Decorative background gradients */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-brand/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-confidence/5 blur-3xl" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="Announcements"
            tone="confidence"
            title={
              <>
                Active Offers &{" "}
                <span className="text-gradient-confidence">New Batches</span>
              </>
            }
            subtitle="Check out our latest scholarship schemes, board preparation batches, and computer classes in Patna."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          {ANNOUNCEMENTS.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-white shadow-soft transition-all duration-300 hover:border-brand/30 hover:shadow-card-hover"
              >
                {/* Poster Container with Click to Zoom */}
                <div
                  className="group relative w-full overflow-hidden bg-slate-100 cursor-pointer flex items-center justify-center"
                  style={{ minHeight: "260px" }}
                  onClick={() => setLightbox({ src: item.image, title: item.title })}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    style={{ maxHeight: "340px" }}
                  />
                  <div className="absolute inset-0 bg-foreground/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                    <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-brand-dark shadow-lg">
                      <ZoomIn className="h-4 w-4 text-brand" />
                      View Full Poster
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <span className={`chip border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${item.badgeColor}`}>
                      <Sparkles className="mr-0.5 h-3 w-3 inline" />
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-heading text-lg font-bold text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {item.subtitle}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-foreground/80">
                    {item.description}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="mt-4 flex-1 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-xs text-foreground/90">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Call to Actions */}
                  <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      className="btn btn-outline btn-sm flex-1"
                    >
                      <Phone className="h-3.5 w-3.5 text-brand" />
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(item.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm flex-1"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Inquiry
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox for viewing flyers fullscreen */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-foreground/95 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.figure
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-[85vh] max-w-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[75vh] w-auto mx-auto rounded-xl object-contain shadow-2xl ring-2 ring-white/10"
              />
              <figcaption className="mt-4 text-center text-sm text-white/90">
                <span className="font-bold text-confidence">{lightbox.title}</span>
                <span className="block mt-1 text-xs text-white/70">Click outside to close or press ESC</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
