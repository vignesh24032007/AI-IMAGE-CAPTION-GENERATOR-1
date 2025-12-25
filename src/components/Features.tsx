import { motion } from "framer-motion";
import { 
  Upload, 
  Cpu, 
  Search, 
  MessageSquare, 
  Shield, 
  Zap 
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Easy Image Upload",
    description: "Upload images from your device or paste URLs. Supports all major formats including JPG, PNG, and WebP.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Captioning",
    description: "State-of-the-art Vision Transformers and CNN-LSTM models generate accurate, contextual captions.",
  },
  {
    icon: Search,
    title: "Smart Search & Filter",
    description: "Find images instantly using keywords from generated captions. Filter by categories like objects, nature, or people.",
  },
  {
    icon: MessageSquare,
    title: "Feedback System",
    description: "Rate captions to improve AI accuracy. Your feedback helps our models learn and generate better results.",
  },
  {
    icon: Shield,
    title: "Secure Storage",
    description: "All images and captions are encrypted and stored securely. Access your library anytime, anywhere.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized models deliver captions in milliseconds. Process hundreds of images simultaneously.",
  },
];

const Features = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(185_80%_50%_/_0.05),_transparent_60%)]" />
      
      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage and caption your images with AI precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold font-display mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
