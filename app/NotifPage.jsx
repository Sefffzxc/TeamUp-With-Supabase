import { Dimensions, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function NotificationsOverlay({ visible, onClose }) {
  const notifications = [
    { id: 1, text: 'Someone Apply in Your Group', time: '20m ago' },
    { id: 2, text: 'Someone Apply in Your Group', time: '20m ago' },
    { id: 2, text: 'Someone Apply in Your Group', time: '20m ago' }
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity 
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.container}>
            {/* Header */}
            <Text style={styles.title}>Notifications</Text>

            {/* Notification Items */}
            <View style={styles.notificationsContainer}>
              {notifications.map((notification) => (
                <TouchableOpacity
                  key={notification.id}
                  style={styles.notificationItem}
                  activeOpacity={0.7}
                >
                  <Text style={styles.notificationText}>
                    {notification.text}
                  </Text>
                  <Text style={styles.timeText}>
                    {notification.time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 60 : 50,
    paddingHorizontal: 16,
  },
  container: {
    backgroundColor: '#f5f5f5',
    borderRadius: screenWidth * 0.06,
    padding: screenWidth * 0.06,
    width: screenWidth > 400 ? 400 : screenWidth * 0.9,
    maxHeight: screenHeight * 0.7,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: screenWidth * 0.06,
    fontWeight: '600',
    marginBottom: screenWidth * 0.05,
    color: '#000',
  },
  notificationsContainer: {
    gap: screenWidth * 0.04,
  },
  notificationItem: {
    backgroundColor: '#d1d1d1',
    borderRadius: screenWidth * 0.05,
    padding: screenWidth * 0.05,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationText: {
    fontSize: screenWidth * 0.04,
    color: '#000',
    fontWeight: '400',
    flex: 1,
  },
  timeText: {
    fontSize: screenWidth * 0.035,
    color: '#666',
    marginLeft: 12,
  },
});