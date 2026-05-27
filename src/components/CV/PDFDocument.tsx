/* eslint-disable jsx-a11y/alt-text */
import { Document, Page, Text, View, StyleSheet, Image, Svg, Path, Circle } from '@react-pdf/renderer';
import type { CVData } from '@/data/cvData';

/**
 * PDFDocument Component
 * High-fidelity A4 PDF version of the CV Sidebar Layout.
 * Uses mm for precise A4 layout (210mm x 297mm).
 * Incorporates SVG icons and refined typography for the "Stitch" aesthetic.
 */

// Define styles using mm for A4 precision
const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 0,
    height: '100%',
  },
  sidebar: {
    width: '32%',
    backgroundColor: '#F9FAFB',
    borderRight: '1px solid #E5E7EB',
    padding: '10mm',
    height: '100%',
  },
  main: {
    width: '68%',
    padding: '12mm',
    height: '100%',
  },
  
  // Profile Section
  photoContainer: {
    width: '28mm',
    height: '28mm',
    backgroundColor: '#E5E7EB',
    borderRadius: '4mm',
    marginBottom: '6mm',
    overflow: 'hidden',
    border: '1px solid #D1D5DB',
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  name: {
    fontSize: 22,
    fontWeight: 'black',
    color: '#2563EB',
    marginBottom: 4,
    fontFamily: 'Helvetica-Bold',
  },
  tagline: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#111827',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: '10mm',
    fontFamily: 'Helvetica-Bold',
  },
  
  // Sidebar Sections
  sidebarSection: {
    marginBottom: '8mm',
  },
  sectionHeader: {
    fontSize: 8,
    fontWeight: 'black',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#6B7280',
    marginBottom: '5mm',
    fontFamily: 'Helvetica-Bold',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '3mm',
    gap: 8,
  },
  iconContainer: {
    width: 14,
    height: 14,
    color: '#2563EB',
  },
  contactText: {
    fontSize: 9,
    color: '#4B5563',
    fontFamily: 'Helvetica',
  },
  
  // Skills
  skillCat: {
    marginBottom: '4mm',
  },
  skillCatTitle: {
    fontSize: 7.5,
    fontWeight: 'bold',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: '2mm',
    fontFamily: 'Helvetica-Bold',
  },
  skillsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  skillBadge: {
    fontSize: 8.5,
    backgroundColor: '#F3F4F6',
    color: '#374151',
    padding: '1.5 5',
    borderRadius: 4,
    border: '1px solid #E5E7EB',
    fontFamily: 'Helvetica-Bold',
  },
  
  // Education
  eduItem: {
    marginBottom: '4mm',
  },
  eduDegree: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Helvetica-Bold',
    lineHeight: 1.2,
  },
  eduSchool: {
    fontSize: 9,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 1,
    fontFamily: 'Helvetica-Bold',
  },
  eduYear: {
    fontSize: 8,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 1,
    fontFamily: 'Helvetica',
  },
  
  // Main Content
  mainSection: {
    marginBottom: '10mm',
  },
  mainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: '6mm',
  },
  mainTitle: {
    fontSize: 11,
    fontWeight: 'black',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#111827',
    fontFamily: 'Helvetica-Bold',
  },
  summary: {
    fontSize: 10.5,
    color: '#4B5563',
    lineHeight: 1.6,
    textAlign: 'justify',
    fontFamily: 'Helvetica',
  },
  
  // Experience
  timeline: {
    borderLeft: '1px solid #E5E7EB',
    marginLeft: 15,
    paddingLeft: 20,
    position: 'relative',
  },
  jobItem: {
    marginBottom: '8mm',
    position: 'relative',
  },
  jobDot: {
    position: 'absolute',
    left: -25.5,
    top: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    border: '2px solid #2563EB',
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '2mm',
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'black',
    color: '#111827',
    fontFamily: 'Helvetica-Bold',
  },
  jobCompany: {
    fontSize: 11,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 1,
    fontFamily: 'Helvetica-Bold',
  },
  jobPeriod: {
    fontSize: 8.5,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
  },
  bulletList: {
    marginTop: '2mm',
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  bulletPointContainer: {
    width: 10,
  },
  bulletPoint: {
    fontSize: 10,
    color: '#2563EB',
  },
  bulletText: {
    fontSize: 10.5,
    color: '#4B5563',
    lineHeight: 1.4,
    flex: 1,
    fontFamily: 'Helvetica',
  },
  
  footer: {
    marginTop: 'auto',
    borderTop: '1px solid #F3F4F6',
    paddingTop: '6mm',
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 7.5,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontFamily: 'Helvetica',
  }
});

// Icon Components (Simple SVG paths)
const Icon = ({ children }: { children: React.ReactNode }) => (
  <View style={styles.iconContainer}>
    <Svg viewBox="0 0 24 24" width="14" height="14">
      {children}
    </Svg>
  </View>
);

const MailIcon = () => (
  <Icon>
    <Path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M22 6l-10 7L2 6" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

const PhoneIcon = () => (
  <Icon>
    <Path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

const MapPinIcon = () => (
  <Icon>
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="10" r="3" fill="none" stroke="#2563EB" strokeWidth="2" />
  </Icon>
);

const LinkedinIcon = () => (
  <Icon>
    <Path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M2 9h4v12H2z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="4" cy="4" r="2" fill="#2563EB" />
  </Icon>
);

const GithubIcon = () => (
  <Icon>
    <Path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

const UserIcon = () => (
  <Icon>
    <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="7" r="4" fill="none" stroke="#2563EB" strokeWidth="2" />
  </Icon>
);

const BriefcaseIcon = () => (
  <Icon>
    <Path d="M2 7h20v13H2z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

interface PDFDocumentProps {
  data: CVData;
}

export const CVDocument = ({ data }: PDFDocumentProps) => (
  <Document title={`${data.personal.name}_CV`}>
    <Page size="A4" style={styles.page}>
      {/* Sidebar - 32% */}
      <View style={styles.sidebar}>
        <View style={styles.photoContainer}>
          {data.personal.photos.print ? (
            <Image src={data.personal.photos.print} style={styles.photo} />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <UserIcon />
            </View>
          )}
        </View>
        
        <View style={{ marginBottom: '8mm' }}>
          <Text style={styles.name}>{data.personal.name}</Text>
          <Text style={styles.tagline}>{data.personal.tagline}</Text>
        </View>

        <View style={styles.sidebarSection}>
          <Text style={styles.sectionHeader}>Contact</Text>
          <View style={styles.contactItem}><MailIcon /><Text style={styles.contactText}>{data.personal.contact.email}</Text></View>
          <View style={styles.contactItem}><PhoneIcon /><Text style={styles.contactText}>{data.personal.contact.phone}</Text></View>
          <View style={styles.contactItem}><MapPinIcon /><Text style={styles.contactText}>{data.personal.contact.location}</Text></View>
          <View style={styles.contactItem}><LinkedinIcon /><Text style={styles.contactText}>{data.personal.contact.linkedin}</Text></View>
          <View style={styles.contactItem}><GithubIcon /><Text style={styles.contactText}>{data.personal.contact.github}</Text></View>
        </View>

        <View style={styles.sidebarSection}>
          <Text style={styles.sectionHeader}>Expertise</Text>
          {data.skills.map((cat, i) => (
            <View key={i} style={styles.skillCat}>
              <Text style={styles.skillCatTitle}>{cat.title}</Text>
              <View style={styles.skillsList}>
                {cat.skills.map((skill, j) => (
                  <Text key={j} style={styles.skillBadge}>{skill}</Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.sidebarSection}>
          <Text style={styles.sectionHeader}>Education</Text>
          {data.education.map((edu, i) => (
            <View key={i} style={styles.eduItem}>
              <Text style={styles.eduDegree}>{edu.degree}</Text>
              <Text style={styles.eduSchool}>{edu.school}</Text>
              <Text style={styles.eduYear}>{edu.year}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Main Content - 68% */}
      <View style={styles.main}>
        <View style={styles.mainSection}>
          <View style={styles.mainHeader}>
            <UserIcon />
            <Text style={styles.mainTitle}>Professional Summary</Text>
          </View>
          <Text style={styles.summary}>{data.summary}</Text>
        </View>

        <View style={styles.mainSection}>
          <View style={styles.mainHeader}>
            <BriefcaseIcon />
            <Text style={styles.mainTitle}>Professional Experience</Text>
          </View>
          
          <View style={styles.timeline}>
            {data.experience.map((job, i) => (
              <View key={i} style={styles.jobItem}>
                <View style={styles.jobDot} />
                <View style={styles.jobHeader}>
                  <View>
                    <Text style={styles.jobTitle}>{job.title}</Text>
                    <Text style={styles.jobCompany}>{job.company}</Text>
                  </View>
                  <Text style={styles.jobPeriod}>{job.period}</Text>
                </View>
                <View style={styles.bulletList}>
                  {job.bullets.map((bullet, j) => (
                    <View key={j} style={styles.bulletItem}>
                      <View style={styles.bulletPointContainer}><Text style={styles.bulletPoint}>•</Text></View>
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Text>{data.personal.contact.location}</Text>
          <Text>Generated by {data.personal.name} CV Portfolio</Text>
        </View>
      </View>
    </Page>
  </Document>
);
