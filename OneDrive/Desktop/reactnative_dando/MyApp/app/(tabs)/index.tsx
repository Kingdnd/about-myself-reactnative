import React, { useState } from 'react';
import { Alert, StyleSheet, Switch, TouchableOpacity, useColorScheme, View } from 'react-native';

import { Image } from 'expo-image';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';

type ThemeMode = 'light' | 'dark';

type PortfolioProject = {
  title: string;
  subtitle: string;
  description: string;
};

type Skill = {
  name: string;
};

const lightPalette = {
  background: '#eaf5fb',
  headerBackground: '#A1CEDC',
  bannerBg: '#ffffff',
  bannerText: '#0f172a',
  text: '#0f172a',
  mutedText: '#334155',
  cardBackground: '#ffffff',
  cardBorder: '#e2e8f0',
  skillBg: '#e0e7ff',
  skillText: '#1e293b',
  projectBg: '#f8fafc',
  infoBg: '#eef2ff',
  buttonBg: '#0a7ea4',
  buttonText: '#ffffff',
};

const darkPalette = {
  background: '#0f172a',
  headerBackground: '#1e293b',
  bannerBg: '#1a2633',
  bannerText: '#f8fafc',
  text: '#f8fafc',
  mutedText: '#cbd5e1',
  cardBackground: '#172033',
  cardBorder: '#334155',
  skillBg: '#334155',
  skillText: '#e2e8f0',
  projectBg: '#1c2633',
  infoBg: '#0f172a',
  buttonBg: '#0e7490',
  buttonText: '#ffffff',
};

const skills: Skill[] = [
  { name: 'React Native' },
  { name: 'TypeScript' },
  { name: 'Expo' },
  { name: 'UI/UX Design' },
  { name: 'API Integration' },
  { name: 'Mobile Prototyping' },
];

const projects: PortfolioProject[] = [
  {
    title: 'RESCUE',
    subtitle: 'Barangay Risk Reduction & Management',
    description:
      'A centralized disaster response platform for Barangay 12, Nasugbu, replacing manual announcements with digital alerts and status updates.',
  },
  {
    title: 'BeautyGo Salon & Spa',
    subtitle: 'AI-driven appointment booking',
    description:
      'Intelligent booking system with face-shape detection and personalized hairstyle recommendations for reservations.',
  },
  {
    title: 'Ellens Catering',
    subtitle: 'Online catering management',
    description:
      'A customer portal for browsing event packages, making reservations, and sharing event details seamlessly.',
  },
  {
    title: 'Library Management',
    subtitle: 'Member catalog & circulation',
    description:
      'A library system for searching inventory, borrowing books, and tracking account activity for members and staff.',
  },
  {
    title: "King's Samgyupsal",
    subtitle: 'Korean BBQ dining reservations',
    description:
      'A table booking and dining management system for selecting grill tables, scheduling meals, and communicating party preferences.',
  },
  {
    title: 'Hotel Management',
    subtitle: 'Guest booking and coordination',
    description:
      'A hospitality platform for browsing rooms, managing reservations, and sharing special requests with staff.',
  },
];

export default function HomeScreen() {
  const systemScheme = useColorScheme() ?? 'light';
  const [theme, setTheme] = useState<ThemeMode>(systemScheme as ThemeMode);
  const palette = theme === 'dark' ? darkPalette : lightPalette;

  return (
    <ParallaxScrollView
      backgroundColor={palette.background}
      contentBackgroundColor={palette.background}
      headerBackgroundColor={{ light: palette.headerBackground, dark: palette.headerBackground }}
      headerImage={
        <View style={[styles.headerImagePlaceholder, { backgroundColor: palette.headerBackground }]}> 
          <View style={[styles.headerBanner, { backgroundColor: palette.bannerBg, borderColor: palette.cardBorder }]}> 
            <ThemedText type="title" style={[styles.bannerTitle, { color: palette.bannerText }]}> 
              Portfolio
            </ThemedText>
            <ThemedText style={[styles.bannerSubtitle, { color: palette.bannerText }]}> 
              Mobile-first solutions built with clarity, speed, and usability.
            </ThemedText>
          </View>
        </View>
      }>
      <View style={[styles.section, styles.card, { backgroundColor: palette.cardBackground, borderColor: palette.cardBorder }]}> 
        <View style={styles.headerRow}>
          <Image
            source={require('@/assets/images/dando.png')}
            style={styles.avatar}
            contentFit="cover"
          />
          <View style={styles.headerText}>
            <ThemedText type="title" style={{ color: palette.text }}>
              King Exiquiel C. Dando
            </ThemedText>
            <ThemedText type="subtitle" style={{ color: palette.mutedText }}>
              Mobile Developer | UX-minded React Native Engineer
            </ThemedText>
            <ThemedText style={{ color: palette.mutedText }}>
              Focused on smooth user experiences, strong branding, and reliable mobile systems.
            </ThemedText>
          </View>
        </View>
        <View style={styles.themeToggleRow}>
          <ThemedText type="defaultSemiBold" style={{ color: palette.text }}>
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </ThemedText>
          <Switch
            value={theme === 'dark'}
            trackColor={{ false: '#c7e7f5', true: '#0a7ea4' }}
            thumbColor={theme === 'dark' ? '#ffffff' : '#ffffff'}
            onValueChange={value => setTheme(value ? 'dark' : 'light')}
          />
        </View>
      </View>

      <View style={[styles.section, styles.card, { backgroundColor: palette.cardBackground, borderColor: palette.cardBorder }]}> 
        <ThemedText type="subtitle" style={[styles.sectionTitle, { color: palette.text }]}> 
          About Me
        </ThemedText>
        <ThemedText style={[styles.sectionText, { color: palette.mutedText }]}> 
          I build polished mobile experiences with React Native and TypeScript. My work focuses on
          creating user-friendly applications that solve real operational challenges for clients,
          from community disaster response to hospitality and booking platforms.
        </ThemedText>
      </View>

      <View style={[styles.section, styles.card, { backgroundColor: palette.cardBackground, borderColor: palette.cardBorder }]}> 
        <ThemedText type="subtitle" style={[styles.sectionTitle, { color: palette.text }]}> 
          Skills
        </ThemedText>
        <View style={styles.skillGrid}>
          {skills.map(skill => (
            <View key={skill.name} style={[styles.skillChip, { backgroundColor: palette.skillBg }]}> 
              <ThemedText type="defaultSemiBold" style={[styles.skillText, { color: palette.skillText }]}> 
                {skill.name}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.section, styles.card, { backgroundColor: palette.cardBackground, borderColor: palette.cardBorder }]}> 
        <ThemedText type="subtitle" style={[styles.sectionTitle, { color: palette.text }]}> 
          Featured Projects
        </ThemedText>
        {projects.map(project => (
          <View key={project.title} style={[styles.projectCard, { backgroundColor: palette.projectBg, borderColor: palette.cardBorder }]}> 
            <ThemedText type="defaultSemiBold" style={[styles.projectTitle, { color: palette.text }]}> 
              {project.title}
            </ThemedText>
            <ThemedText type="subtitle" style={[styles.projectSubtitle, { color: palette.mutedText }]}> 
              {project.subtitle}
            </ThemedText>
            <ThemedText style={[styles.projectDescription, { color: palette.mutedText }]}>{project.description}</ThemedText>
          </View>
        ))}
      </View>

      <View style={[styles.section, styles.card, styles.contactCard, { backgroundColor: palette.cardBackground, borderColor: palette.cardBorder }]}> 
        <ThemedText type="subtitle" style={[styles.sectionTitle, { color: palette.text }]}> 
          Let&apos;s Connect
        </ThemedText>
        <ThemedText style={[styles.sectionText, styles.contactText, { color: palette.mutedText }]}> 
          Interested in a mobile project? Tap below to send a quick message and start the conversation.
        </ThemedText>
        <View style={[styles.contactInfoBox, { backgroundColor: palette.infoBg, borderColor: palette.cardBorder }]}> 
          <ThemedText type="defaultSemiBold" style={[styles.contactInfoLabel, { color: palette.text }]}> 
            Email
          </ThemedText>
          <ThemedText style={[styles.contactInfoText, { color: palette.mutedText }]}>dando.kingexiquiel.c@gmail.com</ThemedText>
          <ThemedText type="defaultSemiBold" style={[styles.contactInfoLabel, styles.contactInfoMarginTop, { color: palette.text }]}> 
            Phone
          </ThemedText>
          <ThemedText style={[styles.contactInfoText, { color: palette.mutedText }]}>09753154531</ThemedText>
        </View>
        <TouchableOpacity
          style={[styles.contactButton, { backgroundColor: palette.buttonBg }]}
          onPress={() =>
            Alert.alert(
              'Contact King',
              'Thanks for your interest! Email me at dando.kingexiquiel.c@gmail.com or call me at 09753154531 to start a project discussion.',
            )
          }>
          <ThemedText type="defaultSemiBold" style={[styles.contactButtonText, { color: palette.buttonText }]}> 
            Contact Me
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOpacity: 0.04,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerText: {
    flex: 1,
    gap: 8,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#dbeafe',
  },
  headerImagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#cfe8f7',
  },
  headerBanner: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#ffffff',
    padding: 26,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  bannerTitle: {
    color: '#0f172a',
    marginBottom: 10,
    fontSize: 38,
  },
  bannerSubtitle: {
    color: '#334155',
    lineHeight: 26,
  },
  sectionTitle: {
    marginBottom: 14,
    color: '#0f172a',
  },
  sectionText: {
    lineHeight: 22,
    color: '#334155',
  },
  contactText: {
    marginBottom: 20,
    color: '#334155',
  },
  themeToggleRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skillGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  skillChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#e0e7ff',
    marginRight: 10,
    marginBottom: 10,
  },
  skillText: {
    color: '#1e293b',
  },
  projectCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    padding: 18,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  projectTitle: {
    marginBottom: 8,
    color: '#0f172a',
  },
  projectSubtitle: {
    marginBottom: 10,
    color: '#334155',
  },
  projectDescription: {
    lineHeight: 22,
    color: '#475569',
  },
  contactCard: {
    alignItems: 'stretch',
  },
  contactInfoBox: {
    backgroundColor: '#eef2ff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  contactInfoLabel: {
    color: '#0f172a',
    marginBottom: 4,
  },
  contactInfoText: {
    color: '#334155',
    marginBottom: 12,
    lineHeight: 22,
  },
  contactInfoMarginTop: {
    marginTop: 10,
  },
  contactButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#ffffff',
  },
});
