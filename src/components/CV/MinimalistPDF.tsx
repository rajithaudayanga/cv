import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { CVData } from '@/data/cvData';

// Register fonts if needed, but we'll use standard ones for maximum compatibility for now
// Helvetica is built-in to react-pdf

const styles = StyleSheet.create({
  page: {
    padding: '15mm',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: '8mm',
    borderBottom: '1px solid #E5E7EB',
    paddingBottom: '6mm',
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 4,
  },
  contactItem: {
    fontSize: 9,
    color: '#4B5563',
  },
  
  section: {
    marginBottom: '6mm',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottom: '1px solid #E5E7EB',
    paddingBottom: 4,
    marginBottom: '4mm',
    fontFamily: 'Helvetica-Bold',
  },
  summary: {
    fontSize: 10,
    color: '#374151',
    lineHeight: 1.6,
    textAlign: 'justify',
  },
  
  // Experience
  jobItem: {
    marginBottom: '6mm',
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 2,
  },
  jobTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Helvetica-Bold',
  },
  jobPeriod: {
    fontSize: 9,
    color: '#6B7280',
  },
  jobCompany: {
    fontSize: 10,
    color: '#111827',
    fontWeight: 'bold',
    marginBottom: 4,
    textTransform: 'uppercase',
    fontFamily: 'Helvetica-Bold',
  },
  bulletList: {
    marginLeft: '4mm',
    marginTop: 2,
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
    color: '#111827',
  },
  bulletText: {
    flex: 1,
    fontSize: 10,
    color: '#374151',
    lineHeight: 1.4,
  },
  
  // Skills/Expertise
  skillCategory: {
    marginBottom: '4mm',
  },
  skillCategoryTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 2,
    textTransform: 'uppercase',
    fontFamily: 'Helvetica-Bold',
  },
  skillList: {
    fontSize: 10,
    color: '#374151',
    lineHeight: 1.5,
  },
  
  // Education & Projects
  simpleItem: {
    marginBottom: '5mm',
  },
  simpleTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Helvetica-Bold',
  },
  simpleSubtitle: {
    fontSize: 10,
    color: '#111827',
    fontWeight: 'bold',
    marginTop: 1,
    fontFamily: 'Helvetica-Bold',
  },
  simpleDate: {
    fontSize: 9,
    color: '#6B7280',
  },
  simpleDesc: {
    fontSize: 10,
    color: '#374151',
    marginTop: 2,
    lineHeight: 1.4,
  },
});

interface MinimalistPDFProps {
  data: CVData;
}

export const MinimalistPDF = ({ data }: MinimalistPDFProps) => (
  <Document title={`${data.personal.name}_CV_ATS_Friendly`}>
    <Page size="A4" style={styles.page}>
      {/* Header - Simple and linear */}
      <View style={styles.header}>
        <Text style={styles.name}>{data.personal.name}</Text>
        <Text style={styles.title}>{data.personal.title}</Text>
        <View style={styles.contactRow}>
          <Text style={styles.contactItem}>
            {data.personal.contact.email}  |  {data.personal.contact.location}  |  {data.personal.contact.linkedin}  |  {data.personal.contact.github}
          </Text>
        </View>
      </View>

      {/* Summary - Uses standard "SUMMARY" keyword */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Summary</Text>
        <Text style={styles.summary}>{data.summary}</Text>
      </View>

      {/* Experience - Uses standard "EXPERIENCE" keyword */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experience</Text>
        {data.experience.map((job, i) => (
          <View key={i} style={styles.jobItem}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobTitle}>{job.title}</Text>
              <Text style={styles.jobPeriod}>{job.period}</Text>
            </View>
            <Text style={styles.jobCompany}>{job.company}</Text>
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

      {/* Technical Expertise - Uses standard "SKILLS" keyword */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        {data.skills.map((cat, i) => (
          <View key={i} style={styles.skillCategory}>
            <Text style={styles.skillCategoryTitle}>{cat.title}: <Text style={styles.skillList}>{cat.skills.join(', ')}</Text></Text>
          </View>
        ))}
      </View>

      {/* Selected Projects */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Projects</Text>
        {data.projects.map((project, i) => (
          <View key={i} style={styles.simpleItem}>
            <Text style={styles.simpleTitle}>{project.title}</Text>
            <Text style={styles.simpleDesc}>{project.description}</Text>
          </View>
        ))}
      </View>

      {/* Education */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education</Text>
        {data.education.map((edu, i) => (
          <View key={i} style={styles.simpleItem}>
            <View style={styles.jobHeader}>
              <Text style={styles.simpleTitle}>{edu.degree}</Text>
              <Text style={styles.simpleDate}>{edu.year}</Text>
            </View>
            <Text style={styles.simpleSubtitle}>{edu.school}</Text>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);
