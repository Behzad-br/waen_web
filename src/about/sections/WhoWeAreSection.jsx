import React from "react";
import { motion } from "framer-motion";
import { brandColors } from "../data/waenData";
import SectionLabel from "../components/SectionLabel";
import { ArrowRight } from "lucide-react";

export default function WhoWeAreSection() {

  return (
    <section
      id="who-we-are"
      className="py-20 sm:py-24 relative overflow-hidden"
      style={{
        background: "#FFFFFF",
      }}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        {/* Text Content */}
        <div className="max-w-4xl">
            <SectionLabel label="WHO WE ARE" index="01" align="left" />

            <motion.h2
              initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
              style={{ color: brandColors.darkHeading }}
            >
              Western Australian{" "}
              <span className="waen-gradient-text">
                Education Network
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-sm sm:text-base font-mono font-bold text-[#6E308F] uppercase tracking-wider mb-6"
            >
              Organizational Overview &amp; Educational Excellence
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-base sm:text-lg leading-relaxed mb-8"
              style={{ color: brandColors.textGrey }}
            >
              <p>
                Western Australian Education Network (WAEN) is an education organization dedicated to delivering world-class learning opportunities through the internationally recognized Western Australian Curriculum. As an official affiliate of the <strong className="text-[#361547]">School Curriculum and Standards Authority (SCSA), Western Australia</strong>, WAEN is committed to upholding the academic standards, quality assurance, and educational excellence that define one of Australia's leading school education systems.
              </p>
              <p>
                At WAEN, we believe that quality education extends beyond the classroom. Through continuous innovation, strategic partnerships, and a commitment to educational excellence, we empower schools to deliver internationally aligned learning experiences while equipping students with the knowledge, skills, and confidence to thrive in an increasingly interconnected world.
              </p>
            </motion.div>

            {/* Learn More Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a
                href="#what-we-offer"
                className="waen-btn-primary px-7 py-3 rounded-full text-sm font-bold tracking-wide inline-flex items-center gap-2 group shadow-md"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
