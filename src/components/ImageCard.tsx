import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, Copy, Trash2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ImageCardProps {
  id: string;
  imageUrl: string;
  caption: string;
  category?: string;
  onDelete?: (id: string) => void;
}

const ImageCard = ({ id, imageUrl, caption, category = "General", onDelete }: ImageCardProps) => {
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
    toast({
      title: "Copied!",
      description: "Caption copied to clipboard.",
    });
  };

  const handleFeedback = (type: "up" | "down") => {
    setFeedback(type);
    toast({
      title: "Feedback Received",
      description: type === "up" 
        ? "Thank you! This helps improve our AI." 
        : "We'll work on generating better captions.",
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={imageUrl}
          alt={caption}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary backdrop-blur-sm">
            {category}
          </span>
        </div>

        {/* Delete Button */}
        {onDelete && (
          <button
            onClick={() => onDelete(id)}
            className="absolute top-3 right-3 p-2 rounded-full bg-destructive/80 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        <p className="text-sm text-foreground leading-relaxed line-clamp-3">
          {caption}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          {/* Feedback */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleFeedback("up")}
              className={`p-2 rounded-lg transition-all ${
                feedback === "up"
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleFeedback("down")}
              className={`p-2 rounded-lg transition-all ${
                feedback === "down"
                  ? "bg-destructive/20 text-destructive"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
          </div>

          {/* Copy */}
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ImageCard;
