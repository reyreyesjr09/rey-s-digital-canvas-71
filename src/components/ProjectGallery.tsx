import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import useEmblaCarousel from 'embla-carousel-react';

interface ProjectGalleryProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
}

const ProjectGallery = ({ images, isOpen, onClose, projectTitle }: ProjectGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setCurrentIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') scrollPrev();
      if (e.key === 'ArrowRight') scrollNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, scrollPrev, scrollNext]);

  // Reset to first image when opening
  useEffect(() => {
    if (isOpen && emblaApi) {
      emblaApi.scrollTo(0);
    }
  }, [isOpen, emblaApi]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={onClose}
        >
          {/* Backdrop with grid pattern */}
          <div className="absolute inset-0 bg-background/95 backdrop-blur-xl">
            {/* Grid pattern overlay */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(to right, hsl(var(--primary) / 0.3) 1px, transparent 1px),
                  linear-gradient(to bottom, hsl(var(--primary) / 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
              }}
            />
            {/* Radial glow */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.1) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-5xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title */}
            <motion.h3 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-center text-xl md:text-2xl font-display font-bold text-foreground mb-6"
            >
              {projectTitle}
            </motion.h3>

            {/* Close button */}
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              onClick={onClose}
              className="absolute -top-2 right-0 md:-right-4 z-20 p-2 rounded-full 
                bg-card/80 border border-primary/30 text-primary
                hover:bg-primary hover:text-primary-foreground
                transition-all duration-300 group"
              style={{
                boxShadow: '0 0 20px hsl(var(--primary) / 0.3)',
              }}
              whileHover={{
                boxShadow: '0 0 30px hsl(var(--primary) / 0.6)',
              }}
              aria-label="Close gallery"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            </motion.button>

            {/* Carousel */}
            <div className="relative">
              {/* Navigation arrows */}
              {images.length > 1 && (
                <>
                  <motion.button
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    onClick={scrollPrev}
                    className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 z-20 p-3
                      bg-card/80 border border-primary/30 text-primary rounded-full
                      hover:bg-primary hover:text-primary-foreground
                      transition-all duration-300 group"
                    style={{
                      boxShadow: '0 0 15px hsl(var(--primary) / 0.3)',
                    }}
                    whileHover={{
                      boxShadow: '0 0 25px hsl(var(--primary) / 0.6)',
                      scale: 1.1,
                    }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={28} />
                  </motion.button>
                  <motion.button
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    onClick={scrollNext}
                    className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 z-20 p-3
                      bg-card/80 border border-primary/30 text-primary rounded-full
                      hover:bg-primary hover:text-primary-foreground
                      transition-all duration-300 group"
                    style={{
                      boxShadow: '0 0 15px hsl(var(--primary) / 0.3)',
                    }}
                    whileHover={{
                      boxShadow: '0 0 25px hsl(var(--primary) / 0.6)',
                      scale: 1.1,
                    }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Next image"
                  >
                    <ChevronRight size={28} />
                  </motion.button>
                </>
              )}

              {/* Image carousel */}
              <div 
                ref={emblaRef} 
                className="overflow-hidden rounded-xl border border-primary/20"
                style={{
                  boxShadow: '0 0 40px hsl(var(--primary) / 0.2)',
                }}
              >
                <div className="flex">
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="flex-[0_0_100%] min-w-0"
                    >
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 * index }}
                        className="relative aspect-video bg-card"
                      >
                        <img
                          src={image}
                          alt={`${projectTitle} screenshot ${index + 1}`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                        {/* Neon border effect */}
                        <div 
                          className="absolute inset-0 pointer-events-none rounded-xl"
                          style={{
                            boxShadow: 'inset 0 0 30px hsl(var(--primary) / 0.1)',
                          }}
                        />
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dot indicators */}
              {images.length > 1 && (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex justify-center gap-2 mt-6"
                >
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => scrollTo(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        currentIndex === index
                          ? 'w-8 bg-primary'
                          : 'bg-primary/30 hover:bg-primary/60'
                      }`}
                      style={
                        currentIndex === index
                          ? { boxShadow: '0 0 10px hsl(var(--primary) / 0.8)' }
                          : {}
                      }
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectGallery;
