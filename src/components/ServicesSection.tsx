import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  TrendingUp,
  Users,
  Target,
  BarChart3,
  Lightbulb,
  Shield,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Growth Strategy",
    description:
      "We develop comprehensive growth strategies that align with your business goals and market opportunities for sustainable expansion.",
    featured: false,
  },
  {
    icon: Users,
    title: "Leadership Consulting",
    description:
      "Transform your leadership approach with our expert coaching and development programs designed for modern executives.",
    featured: true,
  },
  {
    icon: Target,
    title: "Market Analysis",
    description:
      "Deep-dive market research and competitive analysis to identify opportunities and position your business for success.",
    featured: false,
  },
  {
    icon: BarChart3,
    title: "Financial Advisory",
    description:
      "Strategic financial planning and advisory services to optimize your resources and maximize profitability.",
    featured: false,
  },
  {
    icon: Lightbulb,
    title: "Innovation Labs",
    description:
      "Foster innovation within your organization with our structured ideation and implementation frameworks.",
    featured: true,
  },
  {
    icon: Shield,
    title: "Risk Management",
    description:
      "Comprehensive risk assessment and mitigation strategies to protect your business from uncertainties.",
    featured: false,
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-20 md:py-32 relative" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary uppercase tracking-widest text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Unlock Your Business
            <br />
            <span className="text-gradient-lime">Full Potential</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive consulting services designed to transform your
            business and drive sustainable growth in today's competitive
            landscape.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`group relative p-6 md:p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                service.featured
                  ? "bg-gradient-lime border-transparent"
                  : "bg-card border-border hover:border-primary/50"
              }`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  service.featured
                    ? "bg-primary-foreground/20"
                    : "bg-primary/10"
                }`}
              >
                <service.icon
                  className={`w-7 h-7 ${
                    service.featured ? "text-primary-foreground" : "text-primary"
                  }`}
                />
              </div>

              {/* Content */}
              <h3
                className={`font-display text-xl font-bold mb-3 ${
                  service.featured ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {service.title}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-6 ${
                  service.featured
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                }`}
              >
                {service.description}
              </p>

              {/* Arrow Link */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  service.featured
                    ? "bg-primary-foreground text-primary"
                    : "bg-secondary text-foreground group-hover:bg-primary group-hover:text-primary-foreground"
                }`}
              >
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
