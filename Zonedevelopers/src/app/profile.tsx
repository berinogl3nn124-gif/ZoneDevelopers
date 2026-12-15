import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfileCard } from '@/components/profile-card';
import { SideNavTrigger } from '@/components/side-nav';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const isSmall = width < 375;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: isSmall ? Spacing.two : Spacing.four,
              paddingBottom: BottomTabInset + Spacing.four,
            },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          <View style={[styles.contentWrapper, { maxWidth: MaxContentWidth }]}>
            {/* Top Navigation Bar with SideNav Hamburger Trigger */}
            <View style={styles.topBar}>
              <View style={styles.topBarLeft}>
                <SideNavTrigger />
                <Pressable
                  onPress={() => router.push('/')}
                  style={({ pressed }) => [
                    styles.backButton,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.backButtonText}>← Home</Text>
                </Pressable>
              </View>

              <View style={styles.tagContainer}>
                <ThemedText type="code" style={styles.screenTag}>
                  Profile Screen
                </ThemedText>
              </View>
            </View>

            {/* Centered Profile Card */}
            <View style={styles.cardCenterContainer}>
              <ProfileCard
                name="Zone Developers"
                bio="BSIT-4B | Mobile Application Development. Building responsive and scalable mobile experiences with React Native & Expo."
              />
            </View>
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
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: Spacing.two,
  },
  contentWrapper: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    gap: Spacing.four,
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f294d', // Dark blue
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  tagContainer: {
    paddingHorizontal: Spacing.two,
  },
  screenTag: {
    fontSize: 12,
    color: '#38bdf8',
  },
  cardCenterContainer: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.four,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
