import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import teamMeeting from "@/assets/team-meeting.jpg";
import partnership from "@/assets/partnership.jpg";
import executiveWoman from "@/assets/executive-woman.jpg";

const works = [
  {
    image: teamMeeting,
    title: "TechVenture Scale-Up",
    category: "Growth Strategy",
    description:
      "Helped a tech startup scale from $2M to $15M ARR in just 18 months through strategic market positioning.",
    stats: { value: "650%", label: "Revenue Growth" },
  },
  {
    image: partnership,
    title: "Global Merger Success",
    category: "M&A Advisory",
    description:
      "Facilitated a seamless $50M merger between two industry leaders, ensuring cultural alignment and operational synergy.",
    stats: { value: "$50M", label: "Deal Value" },
  },
  {
    image: executiveWoman,
    title: "Digital Transformation",
    category: "Innovation",
    description:
      "Led end-to-end digital transformation for a Fortune 500 company, reducing operational costs by 40%.",
    stats: { value: "40%", label: "Cost Reduction" },
  },
];

const WorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="works" className="py-20 md:py-32 bg-forest-light" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary uppercase tracking-widest text-sm font-semibold mb-4">
            Our Works
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Success Stories That
            <br />
            <span className="text-gradient-lime">Inspire Growth</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real results from real partnerships. See how we've helped
            businesses transform their potential into measurable success.
          </p>
        </motion.div>

        {/* Works Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <motion.article
              key={work.title}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                {/* Stats Badge */}
                <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl">
                  <p className="text-xl font-bold">{work.stats.value}</p>
                  <p className="text-xs opacity-80">{work.stats.label}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-primary text-sm font-medium">
                  {work.category}
                </span>
                <h3 className="font-display text-xl font-bold text-foreground mt-2 mb-3">
                  {work.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {work.description}
                </p>

                {/* View Case Study Link */}
                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-border"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { value: "99%", label: "Client Satisfaction" },
            { value: "500+", label: "Projects Delivered" },
            { value: "15+", label: "Years Experience" },
            { value: "$2B+", label: "Revenue Generated" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient-lime">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorksSection;
