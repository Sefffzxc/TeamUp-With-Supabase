import { Link } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileSidePanel({ visible, onClose }) {
  const slideAnim = useRef(new Animated.Value(-300)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -300,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleSettings = () => {
    onClose();
    console.log('Settings pressed');
  };

  const handleApplicants = () => {
    onClose();
    console.log('Navigate to Applicants');
  };

  const handleLogout = () => {
    console.log('Logout pressed');
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Side Panel */}
        <Animated.View 
          style={[
            styles.sidePanel,
            {
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
            {/* Profile Section - Now at Top */}
            <View style={styles.profileSection}>
              {/* Avatar Circle */}
              <View style={styles.avatar} />
              
              {/* Profile Text */}
              <View style={styles.textContainer}>
                <Text style={styles.title}>Profile</Text>
                <Text style={styles.subtitle}>Researcher</Text>
              </View>
              
              {/* Divider Line */}
              <View style={styles.divider} />
            </View>
            
            {/* Buttons Section - Middle */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={styles.button}
                onPress={handleSettings}
                activeOpacity={0.7}
              >
                <Link href="../SettingsScreen" style={styles.buttonText}>Settings</Link>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.button}
                onPress={handleApplicants}
                activeOpacity={0.7}
              >
                <Link href="../Applicants/Applicants" style={styles.buttonText}>Applicants</Link>
              </TouchableOpacity>
            </View>
            
            {/* Bottom Section */}
            <View style={styles.bottomSection}>
              <TouchableOpacity 
                style={styles.logoutButton}
                onPress={handleLogout}
                activeOpacity={0.7}
              >
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            </View>
        </Animated.View>
        
        {/* Touchable overlay background to close */}
        <TouchableOpacity 
          style={styles.overlayBackground}
          activeOpacity={1}
          onPress={onClose}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    marginTop: '10%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  sidePanel: {
    width: '70%',
    height: '100%',
    backgroundColor: '#f9fafb',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  safeArea: {
    flex: 1,
  },
  overlayBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  profileSection: {
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 24,
    paddingBottom: 10,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#cbd5e1',
    marginBottom: 16,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  divider: {
    width: 128,
    height: 1,
    backgroundColor: '#d1d5db',
    marginTop: 16,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#111827',
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '500',
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    paddingBottom: 32,
  },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 32,
    backgroundColor: '#d1d5db',
    borderRadius: 4,
  },
  logoutText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '500',
  },
});