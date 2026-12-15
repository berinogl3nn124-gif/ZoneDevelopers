import { router, usePathname } from 'expo-router';
import React, { createContext, useContext, useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';

import { Spacing } from '@/constants/theme';

type SideNavContextType = {
  isOpen: boolean;
  openSideNav: () => void;
  closeSideNav: () => void;
  toggleSideNav: () => void;
};

const SideNavContext = createContext<SideNavContextType>({
  isOpen: false,
  openSideNav: () => {},
  closeSideNav: () => {},
  toggleSideNav: () => {},
});

export function useSideNav() {
  return useContext(SideNavContext);
}

export function SideNavProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openSideNav = () => setIsOpen(true);
  const closeSideNav = () => setIsOpen(false);
  const toggleSideNav = () => setIsOpen((prev) => !prev);

  return (
    <SideNavContext.Provider
      value={{ isOpen, openSideNav, closeSideNav, toggleSideNav }}
    >
      {children}
    </SideNavContext.Provider>
  );
}

export function SideNavTrigger({
  style,
  theme = 'dark',
}: {
  style?: StyleProp<ViewStyle>;
  theme?: 'light' | 'dark';
}) {
  const { openSideNav } = useSideNav();

  const isLightTheme = theme === 'light';
  const lineColor = isLightTheme ? '#0f294d' : '#38bdf8';

  return (
    <Pressable
      onPress={openSideNav}
      accessibilityRole="button"
      accessibilityLabel="Open navigation menu"
      style={({ pressed }) => [
        styles.triggerButton,
        isLightTheme ? styles.triggerButtonLight : styles.triggerButtonDark,
        pressed && styles.buttonPressed,
        style,
      ]}
    >
      <View style={[styles.hamburgerLine, { backgroundColor: lineColor }]} />
      <View
        style={[
          styles.hamburgerLine,
          { width: 14, backgroundColor: lineColor },
        ]}
      />
      <View style={[styles.hamburgerLine, { backgroundColor: lineColor }]} />
    </Pressable>
  );
}

export function SideNavDrawer() {
  const { isOpen, closeSideNav } = useSideNav();
  const pathname = usePathname();
  const { width } = useWindowDimensions();

  if (!isOpen) return null;

  const sidebarWidth = Math.min(300, width * 0.78);

  const navItems = [
    {
      title: 'Home',
      icon: '🏠',
      route: '/',
      isActive: pathname === '/' || pathname === '/index',
    },
    {
      title: 'Profile',
      icon: '👤',
      route: '/profile',
      isActive: pathname === '/profile',
    },
    {
      title: 'Explore',
      icon: '🧭',
      route: '/explore',
      isActive: pathname === '/explore',
    },
  ];

  const handleNavigate = (route: string) => {
    closeSideNav();
    if (pathname !== route) {
      router.push(route as any);
    }
  };

  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="fade"
      onRequestClose={closeSideNav}
    >
      <View style={styles.modalOverlay}>
        {/* Backdrop: Tap anywhere outside to close */}
        <Pressable
          style={styles.backdrop}
          onPress={closeSideNav}
          accessibilityLabel="Close navigation overlay"
        />

        {/* Slide-out Sidebar Panel */}
        <View style={[styles.sidebarPanel, { width: sidebarWidth }]}>
          <SafeAreaView style={styles.safeAreaSidebar}>
            {/* Sidebar Header with Brand & Close Button */}
            <View style={styles.sidebarHeader}>
              <View style={styles.brandContainer}>
                <View style={styles.brandIconDot} />
                <View>
                  <Text style={styles.brandTitle}>Zone Developers</Text>
                  <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>BSIT-4B</Text>
                  </View>
                </View>
              </View>

              <Pressable
                onPress={closeSideNav}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityLabel="Close side navigation"
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </Pressable>
            </View>

            <View style={styles.divider} />

            {/* Navigation Links */}
            <View style={styles.navSection}>
              <Text style={styles.navSectionTitle}>NAVIGATION</Text>
              {navItems.map((item) => (
                <Pressable
                  key={item.route}
                  onPress={() => handleNavigate(item.route)}
                  style={({ pressed }) => [
                    styles.navItem,
                    item.isActive && styles.navItemActive,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.navItemIcon}>{item.icon}</Text>
                  <Text
                    style={[
                      styles.navItemText,
                      item.isActive && styles.navItemTextActive,
                    ]}
                  >
                    {item.title}
                  </Text>
                  {item.isActive && (
                    <View style={styles.activeIndicatorDot} />
                  )}
                </Pressable>
              ))}
            </View>

            {/* Bottom Footer Info */}
            <View style={styles.sidebarFooter}>
              <View style={styles.divider} />
              <Text style={styles.footerText}>
                Mobile Application Development
              </Text>
              <Text style={styles.footerSubtext}>Expo SDK 57 • BSIT-4B</Text>
            </View>
          </SafeAreaView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  triggerButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4.5,
  },
  triggerButtonDark: {
    backgroundColor: '#0f294d',
    borderWidth: 1,
    borderColor: '#1e3a8a',
  },
  triggerButtonLight: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  hamburgerLine: {
    width: 20,
    height: 2.5,
    borderRadius: 2,
  },
  buttonPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
  modalOverlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  sidebarPanel: {
    height: '100%',
    backgroundColor: '#07162c', // Dark blue background
    borderRightWidth: 1,
    borderRightColor: '#1e3a8a',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
  },
  safeAreaSidebar: {
    flex: 1,
    flexDirection: 'column',
  },
  sidebarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandIconDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#38bdf8',
  },
  brandTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionBadge: {
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  sectionBadgeText: {
    color: '#93c5fd',
    fontSize: 11,
    fontWeight: '700',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0f294d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#94a3b8',
    fontSize: 16,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#1e3a8a',
    marginVertical: Spacing.two,
    opacity: 0.5,
  },
  navSection: {
    flex: 1,
    paddingTop: Spacing.two,
    gap: Spacing.one,
  },
  navSectionTitle: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: Spacing.one,
    paddingHorizontal: Spacing.two,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    gap: Spacing.two,
  },
  navItemActive: {
    backgroundColor: '#1e3a8a',
  },
  navItemIcon: {
    fontSize: 18,
  },
  navItemText: {
    color: '#cbd5e1',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  navItemTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  activeIndicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#38bdf8',
  },
  sidebarFooter: {
    paddingVertical: Spacing.three,
    alignItems: 'center',
    gap: 2,
  },
  footerText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '500',
  },
  footerSubtext: {
    color: '#64748b',
    fontSize: 11,
  },
});
