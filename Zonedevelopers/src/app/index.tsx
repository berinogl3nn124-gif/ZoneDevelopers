import * as Device from 'expo-device';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { SideNavTrigger } from '@/components/side-nav';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return 'use browser devtools';
  }
  if (Device.isDevice) {
    return 'shake device or press m in terminal';
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return `press ${shortcut}`;
}

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();

  // Responsive breakpoints
  const isSmall = width < 375;
  const isTablet = width >= 768;
  const isLandscape = width > height && height < 600;

  // Dynamic responsive typography & spacing
  const titleFontSize = isSmall ? 28 : isTablet ? 44 : 34;
  const titleLineHeight = isSmall ? 34 : isTablet ? 50 : 40;
  const horizontalPadding = isSmall ? Spacing.two : isTablet ? Spacing.five : Spacing.three;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: horizontalPadding,
              paddingBottom: BottomTabInset + Spacing.four,
            },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          <View style={[styles.contentWrapper, { maxWidth: MaxContentWidth }]}>
            {/* Top Navigation Bar with SideNav Hamburger Trigger */}
            <View style={styles.topBar}>
              <SideNavTrigger />
              <View style={styles.topBarBrand}>
                <ThemedText style={styles.topBarBrandText}>Zone Developers</ThemedText>
              </View>
              <View style={styles.topBarBadge}>
                <ThemedText style={styles.topBarBadgeText}>BSIT-4B</ThemedText>
              </View>
            </View>

            {/* Super Responsive Dark Blue Hero Card */}
            <View
              style={[
                styles.heroCard,
                isLandscape && styles.heroCardLandscape,
                { padding: isSmall ? Spacing.three : Spacing.four },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  (isSmall || isLandscape) && styles.iconContainerCompact,
                ]}
              >
                <AnimatedIcon />
              </View>

              <View
                style={[
                  styles.heroContent,
                  isLandscape && styles.heroContentLandscape,
                ]}
              >
                <View style={styles.greetingBadge}>
                  <ThemedText style={styles.greetingText}>Hi! 👋</ThemedText>
                </View>

                <ThemedText
                  style={[
                    styles.heroTitle,
                    {
                      fontSize: titleFontSize,
                      lineHeight: titleLineHeight,
                    },
                  ]}
                >
                  Zone Developers
                </ThemedText>

                <View style={styles.sectionBadge}>
                  <ThemedText style={styles.sectionBadgeText}>
                    Section: BSIT-4B
                  </ThemedText>
                </View>

                <ThemedText style={styles.heroSubtext}>
                  Mobile Application Development
                </ThemedText>
              </View>
            </View>

            {/* Responsive Section Header */}
            <View style={styles.sectionHeaderRow}>
              <ThemedText type="code" style={styles.sectionHeaderTitle}>
                Dashboard Overview
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {isTablet ? 'Desktop / Tablet View' : isLandscape ? 'Landscape View' : 'Mobile View'}
              </ThemedText>
            </View>

            {/* Responsive Cards Grid (1-column on mobile, 2-column on tablet/desktop) */}
            <View
              style={[
                styles.cardsContainer,
                isTablet && styles.cardsContainerTablet,
              ]}
            >
              {/* Card 1: Team & Section Information */}
              <Pressable
                style={({ pressed }) => [
                  styles.cardWrapper,
                  isTablet && styles.cardWrapperHalf,
                  pressed && styles.cardPressed,
                ]}
              >
                <ThemedView type="backgroundElement" style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={styles.cardIndicator} />
                    <ThemedText type="smallBold">Group Information</ThemedText>
                  </View>
                  <View style={styles.cardRow}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Team Name
                    </ThemedText>
                    <ThemedText style={styles.highlightText}>
                      Zone Developers
                    </ThemedText>
                  </View>
                  <View style={styles.cardRow}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Section
                    </ThemedText>
                    <View style={styles.miniBadge}>
                      <ThemedText style={styles.miniBadgeText}>BSIT-4B</ThemedText>
                    </View>
                  </View>
                  <View style={styles.cardRow}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Status
                    </ThemedText>
                    <ThemedText type="small" style={styles.statusActive}>
                      ● Active Project
                    </ThemedText>
                  </View>
                </ThemedView>
              </Pressable>

              {/* Card 2: Environment & Dimensions */}
              <Pressable
                style={({ pressed }) => [
                  styles.cardWrapper,
                  isTablet && styles.cardWrapperHalf,
                  pressed && styles.cardPressed,
                ]}
              >
                <ThemedView type="backgroundElement" style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.cardIndicator, styles.indicatorGreen]} />
                    <ThemedText type="smallBold">Device & Viewport</ThemedText>
                  </View>
                  <View style={styles.cardRow}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Platform
                    </ThemedText>
                    <ThemedText type="code">{Platform.OS.toUpperCase()}</ThemedText>
                  </View>
                  <View style={styles.cardRow}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Dimensions
                    </ThemedText>
                    <ThemedText type="code">
                      {Math.round(width)}w × {Math.round(height)}h
                    </ThemedText>
                  </View>
                  <View style={styles.cardRow}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Screen Mode
                    </ThemedText>
                    <ThemedText type="code">
                      {isTablet ? 'Tablet/Desktop' : isLandscape ? 'Landscape' : 'Portrait'}
                    </ThemedText>
                  </View>
                </ThemedView>
              </Pressable>

              {/* Card 3: Quick Navigation / Editing Info */}
              <Pressable
                style={({ pressed }) => [
                  styles.cardWrapper,
                  isTablet && styles.cardWrapperHalf,
                  pressed && styles.cardPressed,
                ]}
              >
                <ThemedView type="backgroundElement" style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.cardIndicator, styles.indicatorPurple]} />
                    <ThemedText type="smallBold">Source Route</ThemedText>
                  </View>
                  <ThemedText type="small" themeColor="textSecondary">
                    File: <ThemedText type="code">src/app/index.tsx</ThemedText>
                  </ThemedText>
                </ThemedView>
              </Pressable>

              {/* Card 4: Dev Tools Shortcut */}
              <Pressable
                style={({ pressed }) => [
                  styles.cardWrapper,
                  isTablet && styles.cardWrapperHalf,
                  pressed && styles.cardPressed,
                ]}
              >
                <ThemedView type="backgroundElement" style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.cardIndicator, styles.indicatorAmber]} />
                    <ThemedText type="smallBold">Developer Menu</ThemedText>
                  </View>
                  <ThemedText type="small" themeColor="textSecondary">
                    <ThemedText type="code">{getDevMenuHint()}</ThemedText>
                  </ThemedText>
                </ThemedView>
              </Pressable>
            </View>

            {Platform.OS === 'web' && (
              <View style={styles.webBadgeContainer}>
                <WebBadge />
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
  },
  contentWrapper: {
    width: '100%',
    gap: Spacing.four,
  },
  heroCard: {
    backgroundColor: '#07162c',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#1e3a8a',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  heroCardLandscape: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.three,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerCompact: {
    transform: [{ scale: 0.85 }],
  },
  heroContent: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  heroContentLandscape: {
    alignItems: 'flex-start',
  },
  greetingBadge: {
    backgroundColor: '#1e3a8a',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.half,
    borderRadius: 16,
  },
  greetingText: {
    color: '#93c5fd',
    fontSize: 16,
    fontWeight: '700',
  },
  heroTitle: {
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionBadge: {
    backgroundColor: '#0f294d',
    borderWidth: 1,
    borderColor: '#38bdf8',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 12,
  },
  sectionBadgeText: {
    color: '#38bdf8',
    fontWeight: '700',
    fontSize: 15,
  },
  heroSubtext: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '500',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.one,
  },
  sectionHeaderTitle: {
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardsContainer: {
    width: '100%',
    gap: Spacing.three,
  },
  cardsContainerTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '100%',
  },
  cardWrapperHalf: {
    width: '48.5%',
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  card: {
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.one,
  },
  cardIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563eb',
  },
  indicatorGreen: {
    backgroundColor: '#10b981',
  },
  indicatorPurple: {
    backgroundColor: '#a855f7',
  },
  indicatorAmber: {
    backgroundColor: '#f59e0b',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  highlightText: {
    color: '#1d4ed8',
    fontWeight: '700',
    fontSize: 14,
  },
  miniBadge: {
    backgroundColor: '#1e3a8a',
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
    borderRadius: 6,
  },
  miniBadgeText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 12,
  },
  statusActive: {
    color: '#10b981',
    fontWeight: '600',
  },
  webBadgeContainer: {
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.one,
  },
  topBarBrand: {
    flex: 1,
    paddingHorizontal: Spacing.two,
  },
  topBarBrandText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f294d',
  },
  topBarBadge: {
    backgroundColor: '#0f294d',
    paddingHorizontal: Spacing.two,
    paddingVertical: 4,
    borderRadius: 8,
  },
  topBarBadgeText: {
    color: '#38bdf8',
    fontWeight: '700',
    fontSize: 12,
  },
});
