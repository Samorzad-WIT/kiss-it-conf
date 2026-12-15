import { motion, type Variants } from "framer-motion";
import { whyAttendCards, type WhyAttendCard } from "../content";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

// Pixel art style icons as SVG components
const KnowledgeIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pixel-icon"
  >
    <rect x="4" y="6" width="24" height="20" fill="#24ff54" fillOpacity="0.2" />
    <rect x="4" y="6" width="24" height="4" fill="#24ff54" />
    <rect x="8" y="14" width="16" height="2" fill="#24ff54" />
    <rect x="8" y="18" width="12" height="2" fill="#24ff54" />
    <rect x="8" y="22" width="8" height="2" fill="#24ff54" />
  </svg>
);

const NetworkingIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pixel-icon"
  >
    <rect x="14" y="4" width="4" height="4" fill="#fd00ff" />
    <rect x="4" y="14" width="4" height="4" fill="#fd00ff" />
    <rect x="24" y="14" width="4" height="4" fill="#fd00ff" />
    <rect x="8" y="24" width="4" height="4" fill="#fd00ff" />
    <rect x="20" y="24" width="4" height="4" fill="#fd00ff" />
    <rect x="15" y="8" width="2" height="6" fill="#fd00ff" fillOpacity="0.6" />
    <rect x="8" y="15" width="6" height="2" fill="#fd00ff" fillOpacity="0.6" />
    <rect x="18" y="15" width="6" height="2" fill="#fd00ff" fillOpacity="0.6" />
    <rect x="10" y="20" width="2" height="4" fill="#fd00ff" fillOpacity="0.6" />
    <rect x="20" y="20" width="2" height="4" fill="#fd00ff" fillOpacity="0.6" />
  </svg>
);

const PracticeIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pixel-icon"
  >
    <rect x="2" y="8" width="28" height="18" fill="#6715ff" fillOpacity="0.2" />
    <rect x="2" y="8" width="28" height="4" fill="#6715ff" />
    <rect x="6" y="16" width="4" height="2" fill="#24ff54" />
    <rect x="12" y="16" width="8" height="2" fill="#d2aeff" />
    <rect x="6" y="20" width="6" height="2" fill="#fd00ff" />
    <rect x="14" y="20" width="10" height="2" fill="#d2aeff" />
  </svg>
);

const CommunityIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pixel-icon"
  >
    <rect x="12" y="4" width="8" height="6" fill="#24ff54" />
    <rect
      x="10"
      y="10"
      width="12"
      height="4"
      fill="#24ff54"
      fillOpacity="0.6"
    />
    <rect x="2" y="16" width="6" height="5" fill="#fd00ff" />
    <rect x="1" y="21" width="8" height="3" fill="#fd00ff" fillOpacity="0.6" />
    <rect x="24" y="16" width="6" height="5" fill="#fd00ff" />
    <rect x="23" y="21" width="8" height="3" fill="#fd00ff" fillOpacity="0.6" />
    <rect x="12" y="20" width="8" height="6" fill="#6715ff" />
    <rect
      x="10"
      y="26"
      width="12"
      height="3"
      fill="#6715ff"
      fillOpacity="0.6"
    />
  </svg>
);

const InspirationIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pixel-icon"
  >
    <rect x="12" y="2" width="8" height="4" fill="#24ff54" />
    <rect x="10" y="6" width="12" height="4" fill="#24ff54" fillOpacity="0.8" />
    <rect x="8" y="10" width="16" height="8" fill="#24ff54" fillOpacity="0.6" />
    <rect x="12" y="18" width="8" height="2" fill="#24ff54" fillOpacity="0.4" />
    <rect x="14" y="20" width="4" height="2" fill="#24ff54" fillOpacity="0.4" />
    <rect x="12" y="24" width="8" height="4" fill="#d2aeff" />
    <rect x="14" y="28" width="4" height="2" fill="#d2aeff" fillOpacity="0.6" />
  </svg>
);

/** Map iconKey from content data to actual SVG components */
const iconMap: Record<WhyAttendCard["iconKey"], React.ReactNode> = {
  knowledge: <KnowledgeIcon />,
  networking: <NetworkingIcon />,
  practice: <PracticeIcon />,
  community: <CommunityIcon />,
  inspiration: <InspirationIcon />,
};

/**
 * Karta "Dlaczego warto" wg makiety (Component 4): liquid glass jak kafelki partnerów
 * (tło #f6ecff @5%, promień 24 px, jasna krawędź), ikona w ramce 56 px w kolorze akcentu,
 * tytuł Jersey 10 18 px, opis Inter 14 px #9ca3af.
 * Hover (wariant z makiety): delikatny gradient 135° w kolorze akcentu + wewnętrzna poświata.
 */
const WhyAttendCardComponent = ({
  card,
  className,
}: {
  card: WhyAttendCard;
  className?: string;
}) => {
  return (
    <motion.div
      variants={cardVariants}
      className={`group relative flex flex-col p-6 kiss-liquid-glass ${className || ""}`}
    >
      {/* Poświata na hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage: `linear-gradient(135deg, ${card.accentColor}10 0%, ${card.accentColor}00 50%)`,
          boxShadow: `inset 0 0 30px ${card.accentColor}0f`,
        }}
      />

      <div className="relative flex flex-col gap-[10.8px]">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border-2"
          style={{
            borderColor: card.borderColor,
            backgroundColor: `${card.accentColor}10`,
          }}
        >
          {iconMap[card.iconKey]}
        </div>

        <h3
          className="pt-[5px] font-display text-lg leading-7 tracking-[0.9px]"
          style={{ color: card.accentColor }}
        >
          {card.title}
        </h3>

        <p className="font-sans text-sm leading-[22.75px] text-gray-400">
          {card.description}
        </p>
      </div>
    </motion.div>
  );
};

export const WhyAttendSection = () => {
  return (
    <section
      id="why-attend"
      className="py-24 bg-[#000018] relative scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-sans">
            DLACZEGO WARTO SIĘ POJAWIĆ<span className="text-[#fd00ff]">?</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap justify-center gap-8"
        >
          {whyAttendCards.map((card, index) => (
            <WhyAttendCardComponent
              key={index}
              card={card}
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]"
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
};
