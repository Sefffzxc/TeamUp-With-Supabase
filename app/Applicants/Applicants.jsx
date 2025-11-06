import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ApplicantsScreen() {
  const [applicants] = React.useState([
    {
      id: 1,
      name: 'Ke',
      facebook: 'Keybird',
      email: 'yennyfer@gmail.com',
    },

  ]);

  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [overlayVisible, setOverlayVisible] = useState(false);

  const handleApplicantPress = (applicant) => {
    setSelectedApplicant(applicant);
    setOverlayVisible(true);
  };

  const closeOverlay = () => {
    setOverlayVisible(false);
    setSelectedApplicant(null);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A423F', '#19A8A0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeBtn}>
          <Link href="../HomePage">
              <Ionicons name="close" size={24} color="white" />
          </Link>
          </TouchableOpacity>
          <View style={styles.dateSection}>
            <Text style={styles.todayText}>Today</Text>
            <Text style={styles.dateText}>Apr 08,2022</Text>
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.titleText}>Applicants</Text>
        </View>

        {/* White Container */}
        <View style={styles.whiteContainer}>
          {/* Content Area Inside White Container */}
          <View style={styles.contentArea}>
            <ScrollView
              style={styles.scrollView}
              showsVerticalScrollIndicator={false}
            >
              {applicants.map((applicant) => (
                <TouchableOpacity
                  key={applicant.id}
                  style={styles.applicantCard}
                  onPress={() => handleApplicantPress(applicant)}
                >
                  <View style={styles.cardContent}>
                    <View style={styles.avatar} />
                    <Text style={styles.nameText}>{applicant.name}</Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={24}
                    color="#155e75"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Spacer */}
            <View style={{ flex: 1 }} />

            {/* Done Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.doneBtn}>
                <Link href= "../HomePage" style={styles.doneBtnText}>Done</Link>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Overlay Modal */}
      <Modal
        visible={overlayVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeOverlay}
      >
        <View style={styles.overlay}>
          <View style={styles.overlayContent}>
            {/* Close Button */}
            <TouchableOpacity
              style={styles.overlayCloseBtn}
              onPress={closeOverlay}
            >
              <Ionicons name="close" size={28} color="white" />
            </TouchableOpacity>

            {/* Card Container */}
            <View style={styles.card}>
              {/* Account Name */}
              <TouchableOpacity style={styles.button}>
                <MaterialCommunityIcons
                  name="account"
                  size={20}
                  color="#fff"
                />
                <Text style={styles.buttonText}>
                  {selectedApplicant?.name || 'N/A'}
                </Text>
              </TouchableOpacity>

              {/* Facebook */}
              <TouchableOpacity style={styles.button}>
                <MaterialCommunityIcons
                  name="facebook"
                  size={20}
                  color="#fff"
                />
                <Text style={styles.buttonText}>
                  {selectedApplicant?.facebook || 'N/A'}
                </Text>
              </TouchableOpacity>

              {/* Email */}
              <TouchableOpacity style={styles.button}>
                <MaterialCommunityIcons name="email" size={20} color="#fff" />
                <Text style={styles.buttonText}>
                  {selectedApplicant?.email || 'N/A'}
                </Text>
              </TouchableOpacity>

              {/* Empty Space */}
              <View style={styles.emptySpace} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
  },
  gradientBackground: {
    flex: 1,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 35,
    paddingVertical: 5,
    paddingTop: 25,
  },
  closeBtn: {
    width: 35,
    height: 35,
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateSection: {
    alignItems: 'flex-end',
  },
  todayText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'white',
  },
  dateText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  titleSection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  whiteContainer: {
    flex: 1,
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
  },
  contentArea: {
    flex: 1,
    flexDirection: 'column',
  },
  scrollView: {
    flex: 1,
  },
  applicantCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#d0d0d0',
  },
  nameText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  buttonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 16,
  },
  doneBtn: {
    borderWidth: 2,
    borderColor: '#155e75',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 32,
  },
  doneBtnText: {
    color: '#155e75',
    fontSize: 14,
    fontWeight: '600',
  },

  // Overlay Styles
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  overlayContent: {
    width: '100%',
    maxWidth: 400,
    position: 'relative',
  },
  overlayCloseBtn: {
    position: 'absolute',
    top: -50,
    right: 0,
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 22,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    width: '100%',
    backgroundColor: '#0d9488',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptySpace: {
    height: 20,
  },
});