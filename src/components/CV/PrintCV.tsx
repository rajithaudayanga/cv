"use client";
/* eslint-disable @next/next/no-img-element */

import React from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Briefcase, User } from "lucide-react";
import type { CVDocumentData } from "@/lib/cv-schema";

/**
 * PrintCV Component
 * Optimized for html2canvas/html2pdf by using explicit hex colors
 * and avoiding modern CSS functions like color-mix, lab, or oklch.
 */
interface PrintCVProps {
  data: CVDocumentData;
}

export const PrintCV = React.forwardRef<HTMLDivElement, PrintCVProps>(({ data }, ref) => {
  const { personal, summary, experience, education, skills } = data;

  // Design Tokens (Hardcoded Hex to ensure compatibility)
  const COLORS = {
    primary: "#2563EB",
    dark: "#111827",
    body: "#4B5563",
    label: "#6B7280",
    sidebarBg: "#F9FAFB",
    divider: "#E5E7EB",
    badgeBg: "#F3F4F6",
    textLight: "#9CA3AF",
    white: "#FFFFFF",
    black: "#000000",
  };

  return (
    <div 
      ref={ref} 
      style={{ 
        backgroundColor: COLORS.white, 
        color: "#0f172a", // slate-900 equivalent
        fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        width: '210mm',
        minHeight: '297mm',
        margin: '0 auto',
      }}
      className="print:p-0 shadow-xl print:shadow-none"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @page {
          size: A4;
          margin: 0;
        }
        @media print {
          body { -webkit-print-color-adjust: exact; }
          .no-print { display: none !important; }
        }
      `}} />
      
      <div style={{ display: 'flex', minHeight: '297mm' }}>
        {/* Left Column (Sidebar) - 32% width */}
        <div style={{ 
          width: '32%', 
          backgroundColor: COLORS.sidebarBg, 
          borderRight: `1px solid ${COLORS.divider}`, 
          padding: '2rem', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '2rem' 
        }}>
          {/* Profile Header Block */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             <div style={{ 
               width: '6rem', 
               height: '6rem', 
               backgroundColor: COLORS.divider, 
               borderRadius: '1rem', 
               display: 'flex', 
               alignItems: 'center', 
               justifyContent: 'center', 
               border: `1px solid #D1D5DB`, 
               overflow: 'hidden' 
             }}>
                {personal.photos.print ? (
                  <img src={personal.photos.print} alt={personal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <User size={48} color={COLORS.textLight} />
                )}
             </div>
             <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.025em', color: COLORS.primary, lineHeight: 1, marginBottom: '0.25rem' }}>{personal.name}</h1>
                <p style={{ fontSize: '10px', fontWeight: 800, color: COLORS.dark, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{personal.tagline}</p>
             </div>
          </div>

          {/* Contact Section */}
          <section>
            <h3 style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: COLORS.label, marginBottom: '1.25rem' }}>Contact</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: <Mail size={16} />, text: personal.contact.email },
                { icon: <Phone size={16} />, text: personal.contact.phone },
                { icon: <MapPin size={16} />, text: personal.contact.location },
                { icon: <Linkedin size={16} />, text: personal.contact.linkedin },
                { icon: <Github size={16} />, text: personal.contact.github },
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '11px', color: COLORS.body, fontWeight: 500 }}>
                  <div style={{ color: COLORS.primary }}>{item.icon}</div>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Expertise */}
          <section>
            <h3 style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: COLORS.label, marginBottom: '1.25rem' }}>Expertise</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {skills.map((cat, idx) => (
                <div key={idx}>
                  <h4 style={{ fontSize: '9px', fontWeight: 'bold', color: COLORS.textLight, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>{cat.title}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {cat.skills.map(s => (
                      <span key={s} style={{ fontSize: '10px', backgroundColor: COLORS.badgeBg, color: '#374151', padding: '0.125rem 0.5rem', borderRadius: '0.375rem', fontWeight: 600, border: `1px solid ${COLORS.divider}` }}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h3 style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: COLORS.label, marginBottom: '1.25rem' }}>Education</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {education.map((edu, idx) => (
                <div key={idx}>
                  <p style={{ fontSize: '11px', fontWeight: 'bold', color: COLORS.dark, lineHeight: 1.25 }}>{edu.degree}</p>
                  <p style={{ fontSize: '10px', color: COLORS.primary, fontWeight: 'bold', marginTop: '0.125rem' }}>{edu.school}</p>
                  <p style={{ fontSize: '9px', color: COLORS.textLight, fontWeight: 'bold', textTransform: 'uppercase', marginTop: '0.25rem' }}>{edu.year}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (Main Content) - 68% width */}
        <div style={{ width: '68%', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {/* Summary Section */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
               <div style={{ color: COLORS.primary }}><User size={20} strokeWidth={2.5} /></div>
               <h3 style={{ fontSize: '0.875rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: COLORS.dark }}>Professional Summary</h3>
            </div>
            <p style={{ color: COLORS.body, fontSize: '12px', lineHeight: 1.7, textAlign: 'justify', margin: 0 }}>{summary}</p>
          </section>

          {/* Experience Section */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
               <div style={{ color: COLORS.primary }}><Briefcase size={20} strokeWidth={2.5} /></div>
               <h3 style={{ fontSize: '0.875rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: COLORS.dark }}>Professional Experience</h3>
            </div>
            
            <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: `1px solid ${COLORS.divider}`, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {experience.map((job, idx) => (
                <div key={idx} style={{ position: 'relative' }}>
                  {/* Dot */}
                  <div style={{ 
                    position: 'absolute', 
                    left: '-31px', 
                    top: '6px', 
                    width: '10px', 
                    height: '10px', 
                    borderRadius: '9999px', 
                    backgroundColor: COLORS.white, 
                    border: `2px solid ${COLORS.primary}` 
                  }}></div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <h4 style={{ fontSize: '13px', fontWeight: 900, color: COLORS.dark, lineHeight: 1, marginBottom: '0.25rem' }}>{job.title}</h4>
                      <p style={{ fontSize: '11px', color: COLORS.primary, fontWeight: 'bold', margin: 0 }}>{job.company}</p>
                    </div>
                    <span style={{ fontSize: '9px', fontWeight: 900, color: COLORS.textLight, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{job.period}</span>
                  </div>
                  <ul style={{ listStyle: 'disc', paddingLeft: '1rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.375rem', fontSize: '11px', color: COLORS.body, lineHeight: 'normal' }}>
                    {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Footer extra info */}
          <section style={{ marginTop: 'auto', borderTop: `1px solid #F3F4F6`, paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '8px', color: COLORS.textLight, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <span>{personal.contact.location}</span>
                <span>Generated by {personal.name} CV Portfolio</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
});

PrintCV.displayName = "PrintCV";
