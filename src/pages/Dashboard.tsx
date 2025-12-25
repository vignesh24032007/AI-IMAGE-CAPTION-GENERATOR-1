import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ImageUploader from "@/components/ImageUploader";
import ImageCard from "@/components/ImageCard";
import { Images, Clock, Star } from "lucide-react";

interface CaptionedImage {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
  timestamp: Date;
}

const Dashboard = () => {
  const [images, setImages] = useState<CaptionedImage[]>([
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      caption: "A majestic mountain landscape at golden hour with snow-capped peaks reflecting warm sunlight against a dramatic sky.",
      category: "Nature",
      timestamp: new Date(),
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800",
      caption: "Crystal clear ocean waves rolling onto a pristine sandy beach with vibrant turquoise waters extending to the horizon.",
      category: "Nature",
      timestamp: new Date(),
    },
  ]);

  const handleImageUpload = (imageUrl: string, caption: string) => {
    const categories = ["Nature", "Animals", "People", "Objects", "Architecture"];
    const newImage: CaptionedImage = {
      id: Date.now().toString(),
      imageUrl,
      caption,
      category: categories[Math.floor(Math.random() * categories.length)],
      timestamp: new Date(),
    };
    setImages([newImage, ...images]);
  };

  const handleDelete = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const stats = [
    { icon: Images, label: "Total Images", value: images.length },
    { icon: Clock, label: "This Week", value: images.length },
    { icon: Star, label: "Feedback Given", value: 0 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Upload images and generate AI-powered captions instantly.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mb-12"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold font-display">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-xl font-semibold font-display mb-6">
              Upload New Image
            </h2>
            <ImageUploader onImageUpload={handleImageUpload} />
          </motion.div>

          {/* Recent Images */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-semibold font-display mb-6">
              Recent Captions
            </h2>
            
            {images.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((image) => (
                  <ImageCard
                    key={image.id}
                    id={image.id}
                    imageUrl={image.imageUrl}
                    caption={image.caption}
                    category={image.category}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 rounded-xl bg-card/50 border border-border">
                <Images className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  No images yet. Upload your first image to get started!
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
