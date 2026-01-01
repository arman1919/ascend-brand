import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Users } from "lucide-react";
import { Button } from "./ui/button";
import heroBusiness from "@/assets/hero-business.jpg";

const HeroSection = () => {
  const handleContactClick = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.span
              className="inline-block text-primary uppercase tracking-widest text-sm font-semibold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Strategic Solutions for Growth
            </motion.span>

            <motion.h1
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Transform Your{" "}
              <span className="text-gradient-lime">Vision</span> Into
              Measurable Success
            </motion.h1>

            <motion.p
              className="text-muted-foreground text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              We're dedicated to providing personalized business consulting
              services that empower you to achieve your goals and scale
              effectively.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                variant="hero"
                size="xl"
                onClick={handleContactClick}
                className="group"
              >
                Start Your Journey
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="hero-outline"
                size="xl"
                onClick={() => {
                  const el = document.querySelector("#services");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Services
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Image with floating cards */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Main image */}
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-card"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={heroBusiness}
                  alt="Business consultant in modern office"
                  className="w-full h-[400px] md:h-[500px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </motion.div>

              {/* Floating Stats Card 1 */}
              <motion.div
                className="absolute -top-4 -right-4 md:top-8 md:-right-8 bg-card border border-border rounded-2xl p-4 shadow-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <TrendingUp className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Total Revenue</p>
                    <p className="text-foreground font-bold text-lg">$6.8M</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stats Card 2 */}
              <motion.div
                className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 bg-card border border-border rounded-2xl p-4 shadow-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Users className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Happy Clients</p>
                    <p className="text-foreground font-bold text-lg">500+</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
