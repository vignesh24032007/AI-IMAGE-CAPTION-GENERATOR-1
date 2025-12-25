import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import ImageCard from "@/components/ImageCard";
import { Input } from "@/components/ui/input";
import { Search, Filter, Grid, List } from "lucide-react";

const sampleImages = [
  {
    id: "1",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    caption: "A majestic mountain landscape at golden hour with snow-capped peaks reflecting warm sunlight against a dramatic sky.",
    category: "Nature",
  },
  {
    id: "2",
    imageUrl: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800",
    caption: "Crystal clear ocean waves rolling onto a pristine sandy beach with vibrant turquoise waters extending to the horizon.",
    category: "Nature",
  },
  {
    id: "3",
    imageUrl: "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800",
    caption: "A golden retriever puppy playing in autumn leaves with a joyful expression and wagging tail.",
    category: "Animals",
  },
  {
    id: "4",
    imageUrl: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800",
    caption: "Modern urban skyline at night with illuminated skyscrapers reflecting on calm harbor waters.",
    category: "Architecture",
  },
  {
    id: "5",
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    caption: "Traditional Japanese temple surrounded by cherry blossoms in full bloom during spring season.",
    category: "Architecture",
  },
  {
    id: "6",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    caption: "Gourmet breakfast spread featuring fresh fruits, pastries, and artisan coffee on a marble surface.",
    category: "Objects",
  },
];

const categories = ["All", "Nature", "Animals", "Architecture", "Objects", "People"];

const Gallery = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [images, setImages] = useState(sampleImages);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredImages = useMemo(() => {
    return images.filter((image) => {
      const matchesSearch = image.caption.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || image.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [images, searchQuery, selectedCategory]);

  const handleDelete = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
              Image Gallery
            </h1>
            <p className="text-muted-foreground">
              Browse and search through your captioned images.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by caption keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2 p-1 rounded-lg bg-secondary">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "list"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              <Filter className="w-5 h-5 text-muted-foreground mr-2" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            Showing {filteredImages.length} of {images.length} images
          </p>

          {/* Image Grid */}
          <AnimatePresence mode="wait">
            {filteredImages.length > 0 ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={
                  viewMode === "grid"
                    ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredImages.map((image) => (
                  <ImageCard
                    key={image.id}
                    id={image.id}
                    imageUrl={image.imageUrl}
                    caption={image.caption}
                    category={image.category}
                    onDelete={handleDelete}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16 rounded-xl bg-card/50 border border-border"
              >
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  No images found matching your search criteria.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Gallery;
