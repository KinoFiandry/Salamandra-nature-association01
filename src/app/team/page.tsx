"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

function formatDescription(text: string) {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*|\*[^*]+?\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={index}
          className="font-bold text-[#4B5320] dark:text-sage-200 text-xl"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export default function TeamPage() {
  const { language } = useI18n();
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("group_members")
      .select("*")
      .order("display_order", { ascending: true })
      .then(({ data }) => {
        if (data) setTeamMembers(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading && typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
      }
    }
  }, [loading]);

  return (
    <div className="min-h-screen bg-white dark:bg-sage-950 pb-20 transition-colors duration-300">
      {/* En-tête */}
      <div className="relative py-24 bg-sage-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-6"
          >
            {language === "fr" ? "Notre Équipe" : "Our Team"}
          </motion.h1>
          <div className="w-24 h-2 bg-terracotta-400 rounded-full" />
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-6xl mx-auto px-4 mt-20">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-sage-100 dark:bg-sage-800 rounded-xl flex items-center justify-center text-sage-600 dark:text-sage-300">
            <Users className="w-6 h-6" />
          </div>
          <h2 className="text-4xl font-bold text-sage-800 dark:text-sage-100">
            {language === "fr" ? "Les membres de l'association" : "Association Members"}
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-16 text-sage-500">
            {language === "fr" ? "Chargement de l'équipe..." : "Loading team..."}
          </div>
        ) : teamMembers.length === 0 ? (
          <div className="text-center py-16 text-sage-400">
            <Users className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">
              {language === "fr" ? "Aucun membre pour le moment." : "No team members yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {teamMembers.map((member, index) => {
              const role = language === "fr" ? member.role_fr : member.role_en;
              const bio = language === "fr" ? member.bio_fr : member.bio_en;

              return (
                <motion.div
                  key={member.id || member.name}
                  id={`member-${member.id || index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="scroll-mt-32 bg-sage-50/50 dark:bg-sage-800/40 rounded-3xl p-6 md:p-10 border border-sage-100 dark:border-sage-700 shadow-sm hover:shadow-xl transition-all flex flex-col md:flex-row md:items-start gap-8"
                >
                  {/* Photo fixée en haut à gauche (taille fixe, ne s'étire plus) */}
                  <div className="w-full md:w-64 lg:w-72 h-72 flex-shrink-0 relative rounded-2xl overflow-hidden bg-sage-200 dark:bg-sage-700 shadow-md">
                    <Image
                      src={member.photo_url || "/images/placeholder.jpg"}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 288px"
                      className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Infos à droite : Nom, Rôle et Bio complète */}
                  <div className="flex flex-col flex-grow">
                    <h3 className="text-3xl font-bold text-sage-800 dark:text-sage-100 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-terracotta-500 dark:text-terracotta-400 font-bold text-sm uppercase tracking-wider mb-6">
                      {role}
                    </p>
                    <p className="whitespace-pre-line text-sage-700/80 dark:text-sage-300/90 text-lg leading-relaxed">
                      {formatDescription(bio)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
