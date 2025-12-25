import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, Image, Link2, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface ImageUploaderProps {
  onImageUpload: (imageUrl: string, caption: string) => void;
}

const ImageUploader = ({ onImageUpload }: ImageUploaderProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const mockCaptions = [
    "A serene landscape with rolling hills and a vibrant sunset painting the sky in shades of orange and purple.",
    "A close-up portrait of a golden retriever with expressive brown eyes looking directly at the camera.",
    "An urban street scene with modern architecture and people walking on a busy sidewalk.",
    "A colorful arrangement of fresh fruits and vegetables on a rustic wooden table.",
    "A stunning aerial view of a coastal city with clear blue waters and white sandy beaches.",
  ];

  const processImage = async (url: string) => {
    setIsProcessing(true);
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const randomCaption = mockCaptions[Math.floor(Math.random() * mockCaptions.length)];
    onImageUpload(url, randomCaption);
    
    setIsProcessing(false);
    setPreviewUrl(null);
    setImageUrl("");
    
    toast({
      title: "Caption Generated!",
      description: "Your image has been processed successfully.",
    });
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      }
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUrlSubmit = () => {
    if (imageUrl) {
      setPreviewUrl(imageUrl);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!previewUrl ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Drag & Drop Area */}
          <div
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
              dragActive
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-card/50"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-lg font-medium">Drop your image here</p>
                <p className="text-sm text-muted-foreground mt-1">
                  or click to browse from your device
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Supports JPG, PNG, WebP up to 10MB
              </p>
            </div>
          </div>

          {/* URL Input */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Or paste image URL..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={handleUrlSubmit} disabled={!imageUrl}>
              Load
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          {/* Preview */}
          <div className="relative rounded-xl overflow-hidden bg-card border border-border">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-64 object-cover"
            />
            <button
              onClick={() => setPreviewUrl(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Process Button */}
          <Button
            onClick={() => processImage(previewUrl)}
            disabled={isProcessing}
            className="w-full"
            variant="hero"
            size="lg"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Caption...
              </>
            ) : (
              <>
                <Image className="w-5 h-5" />
                Generate Caption
              </>
            )}
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default ImageUploader;
