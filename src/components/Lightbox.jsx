import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  if (index === null) return null;
  const image = images[index];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center px-4"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 text-white/80 hover:text-white"
        >
          <X size={28} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 text-white/70 hover:text-white"
        >
          <ChevronLeft size={32} />
        </button>

        <motion.img
          key={image.src}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          src={image.src}
          alt={image.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[80vh] max-w-full rounded-md object-contain"
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 text-white/70 hover:text-white"
        >
          <ChevronRight size={32} />
        </button>

        <p className="absolute bottom-5 text-white/70 text-sm">{image.alt}</p>
      </motion.div>
    </AnimatePresence>
  );
}
