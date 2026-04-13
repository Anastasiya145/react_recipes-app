import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface RecipeCardProps {
  id?: string;
  title: string;
  image: string;
  time?: string;
  difficulty?: string;
  category?: string;
  delay?: number;
  onClick?: () => void;
}

const categoryColors: Record<string, string> = {
  Seafood: "bg-sky-600",
  Chicken: "bg-amber-600",
  Vegetarian: "bg-green-600",
  Beef: "bg-rose-700",
  Dessert: "bg-fuchsia-600",
};

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-amber-100 text-amber-700",
  Hard: "bg-red-100 text-red-700",
};

export function RecipeCard({
  id,
  title,
  image,
  time,
  difficulty,
  category,
  delay = 0,
  onClick,
}: RecipeCardProps) {
  const handleOpen = () => {
    onClick?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      onClick={handleOpen}
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && onClick) {
          event.preventDefault();
          handleOpen();
        }
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={id ? `Open recipe ${title}` : title}
      className="group relative overflow-hidden rounded-2xl bg-white cursor-pointer border border-border"
      style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
        onClick={onClick ? handleOpen : undefined}
        className="relative aspect-[4/3] overflow-hidden"
      >
        <ImageWithFallback
          src={image}
          alt={title}
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {category && (
          <div
            className={`pointer-events-none absolute top-4 left-4 rounded-full px-3 py-1.5 text-sm font-medium text-white ${categoryColors[category] || "bg-primary"}`}
          >
            {category}
          </div>
        )}
      </motion.div>

      <div className="p-5">
        <h3 className="mb-3 line-clamp-2">{title}</h3>

        <div className="flex items-center gap-3 flex-wrap">
          {time ? (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm">{time}</span>
            </div>
          ) : null}

          {difficulty ? (
            <div
              className={`px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[difficulty] || "bg-gray-100 text-gray-700"}`}
            >
              {difficulty}
            </div>
          ) : null}
        </div>
      </div>

      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={false}
        animate={{
          boxShadow: "0 0 0 rgba(234, 88, 12, 0)",
        }}
        whileHover={{
          boxShadow: "0 20px 40px rgba(234, 88, 12, 0.15)",
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
