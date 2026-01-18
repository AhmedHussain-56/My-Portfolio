"use client"

import { motion } from "framer-motion"
import { Award, Calendar, ExternalLink } from "lucide-react"

const certificates = [
  {
    title: "MyCaptain Game Development Course",
    issuer: "MyCaptain",
    date: "Sep 2020",
    description:
      "Built projects including first prototype, 3D models, and final playable game under guided mentorship.",
  },
  {
    title: "IBM SkillsBuild Internship - Data Analytics",
    issuer: "CSRBOX",
    date: "Nov 14, 2023",
    description:
      "Completed structured training in data analytics concepts and applied learning modules.",
  },
  {
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Oct 2025",
    description:
      "Performed data cleaning, exploratory analysis, and forensic-style investigation on datasets.",
  },
]

export function Certificates() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {certificates.map((cert, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="group"
        >
          <div className="relative overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-6 h-full transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>

            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Award className="h-6 w-6 text-purple-400" />
                </div>
              </div>

              <h3 className="text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors">
                {cert.title}
              </h3>

              <div className="flex items-center gap-2 text-sm text-zinc-400 mb-3">
                <span className="font-medium text-zinc-300">{cert.issuer}</span>
                <span className="text-zinc-600">|</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {cert.date}
                </div>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">
                {cert.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
