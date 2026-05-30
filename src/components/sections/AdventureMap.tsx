"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Modal from "@/components/ui/Modal";
import { travelPins } from "@/lib/data/travel";
import { useMapModal } from "@/hooks/useMapModal";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "@/hooks/useScrollAnimation";
import { MapPin } from "lucide-react";
import { HikerCharacter } from "@/components/ui/SectionCharacter";

export default function AdventureMap() {
  const { ref, isInView } = useScrollAnimation();
  const { selectedPin, openModal, closeModal } = useMapModal();

  const visited = travelPins.filter((p) => p.visited !== "TODO");

  return (
    <section id="adventures" className="relative py-28 px-6 bg-[#F7EDD8] cross-grid overflow-hidden">
      {/* Warm glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#C4785A]/8 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-[350px] h-[300px] bg-[#D4905A]/6 blur-[100px] rounded-full" />
      </div>

      {/* Hiker character */}
      <div className="absolute bottom-14 right-4 hidden lg:block pointer-events-none opacity-90">
        <HikerCharacter />
      </div>

      <motion.div
        ref={ref}
        className="max-w-5xl mx-auto flex flex-col gap-12 relative z-10"
        variants={staggerContainerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Header */}
        <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionHeading eyebrow="Adventures" title="Places I've wandered." />
            <p className="mt-3 font-body text-sm text-[#8A6A50] max-w-sm">
              Every place leaves something behind. Click a card to read about it.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm font-body text-[#8A6A50] shrink-0">
            <MapPin size={14} className="text-[#C4785A]" />
            <span>{visited.length} places explored</span>
          </div>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          variants={staggerContainerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {travelPins.map((pin) => (
            <motion.button
              key={pin.id}
              variants={fadeUpVariants}
              onClick={() => openModal(pin)}
              aria-label={`Open ${pin.name} journal`}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.2, ease: "easeOut" as const }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4785A] shadow-sm hover:shadow-xl hover:shadow-[#C4785A]/15"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pin.gradient} transition-transform duration-500 group-hover:scale-105`} />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/5" />

              {/* Shimmer on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Top-right emoji */}
              <span className="absolute top-4 right-4 text-2xl opacity-80 group-hover:scale-110 transition-transform duration-200">
                {pin.emoji}
              </span>

              {/* Coming soon chip */}
              {pin.visited === "TODO" && (
                <span className="absolute top-4 left-4 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest bg-black/20 text-white/60 font-body backdrop-blur-sm border border-white/10">
                  Coming soon
                </span>
              )}

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-heading font-semibold text-white text-xl leading-tight">
                  {pin.name}
                </p>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="font-body text-white/60 text-xs">{pin.country}</p>
                  {pin.visited !== "TODO" && (
                    <p className="font-body text-white/40 text-xs">{pin.visited}</p>
                  )}
                </div>

                {/* CTA */}
                <motion.div
                  className="mt-3 h-5 overflow-hidden"
                  initial={false}
                >
                  <motion.span
                    className="flex items-center gap-1 text-xs font-body text-white/60 group-hover:text-white/90 transition-colors"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                  >
                    Read the story →
                  </motion.span>
                </motion.div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Journal modal */}
      <Modal
        isOpen={!!selectedPin}
        onClose={closeModal}
        title={selectedPin ? `${selectedPin.name}, ${selectedPin.country}` : undefined}
      >
        {selectedPin && (
          <div className="flex flex-col gap-6">
            {/* Hero gradient */}
            <div className={`w-full h-36 rounded-xl bg-gradient-to-br ${selectedPin.gradient} flex items-center justify-center`}>
              <span className="text-6xl">{selectedPin.emoji}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-body text-[#78716C] uppercase tracking-widest">
                {selectedPin.visited !== "TODO" ? selectedPin.visited : "Not visited yet"}
              </span>
            </div>

            <p className="font-body text-[#1C1917] leading-relaxed">
              {selectedPin.journal}
            </p>

            {/* Photo grid */}
            <div>
              <p className="text-xs font-body uppercase tracking-widest text-[#78716C] mb-3">Photos</p>
              {selectedPin.photos.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {selectedPin.photos.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      src={src}
                      alt={`${selectedPin.name} — photo ${i + 1}`}
                      className="aspect-square object-cover rounded-lg w-full"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-lg bg-gradient-to-br ${selectedPin.gradient} opacity-25`}
                    >
                      {/* TODO: Add photos */}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
