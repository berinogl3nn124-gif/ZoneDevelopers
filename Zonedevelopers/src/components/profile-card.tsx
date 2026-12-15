import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export type ProfileCardProps = {
  imageUrl?: string;
  name?: string;
  bio?: string;
  onFollowPress?: () => void;
};

export function ProfileCard({
  imageUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  name = 'Zone Developers',
  bio = 'BSIT-4B | Mobile Application Development. Building responsive, beautiful cross-platform applications with React Native & Expo.',
  onFollowPress,
}: ProfileCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollowPress = () => {
    // Requirement: Pressable "Follow" button with onPress that logs to console
    console.log('Follow button pressed!');
    setIsFollowing((prev) => !prev);
    if (onFollowPress) {
      onFollowPress();
    }
  };

  return (
    <View style={styles.cardContainer}>
      {/* 1. Header View with Text title ("My Profile") */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      {/* 2. Circular profile Image (use borderRadius half of width/height: 120/2 = 60) */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.profileImage}
          resizeMode="cover"
        />
      </View>

      {/* 3. Text block for name and short bio */}
      <View style={styles.textBlock}>
        <Text style={styles.nameText}>{name}</Text>
        <Text style={styles.bioText}>{bio}</Text>
      </View>

      {/* 4. Pressable "Follow" button with onPress that logs to console */}
      <Pressable
        onPress={handleFollowPress}
        style={({ pressed }) => [
          styles.followButton,
          isFollowing && styles.followingButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text
          style={[
            styles.followButtonText,
            isFollowing && styles.followingButtonText,
          ]}
        >
          {isFollowing ? '✓ Following' : 'Follow'}
        </Text>
      </Pressable>
    </View>
  );
}

// 3. Flexbox styling challenge:
// Using only StyleSheet and Flexbox properties (flexDirection, justifyContent, alignItems, padding, gap)
// arrange the elements so the card is centered on screen and responsive to different screen widths.
const styles = StyleSheet.create({
  cardContainer: {
    // Flexbox properties
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,

    // Responsive sizing & visuals
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#ffffff',
    borderRadius: 24,

    // Subtle border and elevation
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    width: '100%',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f294d', // Dark blue
    letterSpacing: 0.5,
  },
  imageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60, // Half of width/height (120 / 2 = 60) for a perfect circular shape
    borderWidth: 3,
    borderColor: '#1e3a8a', // Dark blue border
  },
  textBlock: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    padding: 4,
    width: '100%',
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748b',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  followButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 36,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#1e3a8a', // Dark blue
    marginTop: 8,
    minWidth: 140,
  },
  followingButton: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  followButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  followingButtonText: {
    color: '#1e3a8a',
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
