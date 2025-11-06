import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const wp = (percentage) => {
  return (width * percentage) / 100;
};

const hp = (percentage) => {
  return (height * percentage) / 100;
};

const fs = (size) => {
  return Math.round((size * width) / 375);
};

export default function CreateGroupScreen() {
  const [groupName, setGroupName] = useState('');
  const [topic, setTopic] = useState('');
  const [studentRole, setStudentRole] = useState('');
  const [roleDescription, setRoleDescription] = useState('');
  const [email, setEmail] = useState('');

  const handleCreate = () => {
    console.log('Creating group with:', {
      groupName,
      topic,
      studentRole,
      roleDescription,
      email
    });
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
    <View style={styles.container}>
      
      {/* Header Container - Dark Green with Group Name */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={['#0A423F', '#19A8A0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientBackground}
        >
        <TouchableOpacity style={styles.closeButton}>
          <Link href= "../HomePage" style={styles.closeIcon}>✕</Link>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Group</Text>
        
        {/* Group Name Input */}
        <View style={styles.outerBorder}>
          <View style={styles.inputContainer}>
            <Ionicons name="people" size={wp(5.5)} color="white" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Name of the Group"
              placeholderTextColor="#8BA5A0"
              value={groupName}
              onChangeText={setGroupName}
            />
          </View>
        </View>
      
          {/* Inner Form Card */}
          <View style={styles.formCard}>
            {/* Topic Section */}
            <Text style={styles.sectionLabel}>Topic</Text>
            <View style={styles.outerBorder1}>
              <View style={styles.inputContainer1}>
                <Ionicons name="document-text" size={wp(5.5)} color="white" style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Group Topic"
                  placeholderTextColor="#8BA5A0"
                  value={topic}
                  onChangeText={setTopic}
                />
              </View>
            </View>

            {/* Team Need Section */}
            <Text style={styles.sectionLabel}>Team Need</Text>
            <View style={styles.outerBorder2}>
              <View style={styles.inputContainer2}>
                <Ionicons name="person-add" size={wp(5.5)} color="white" style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Student's Role"
                  placeholderTextColor="#8BA5A0"
                  value={studentRole}
                  onChangeText={setStudentRole}
                />
              </View>
            </View>

            <View style={styles.outerBorder3}>
              <View style={styles.inputContainer3}>
                <Ionicons name="document-text-outline" size={wp(5.5)} color="white" style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Student's Role Description"
                  placeholderTextColor="#8BA5A0"
                  value={roleDescription}
                  onChangeText={setRoleDescription}
                />
              </View>
            </View>

            {/* Add More Button */}
            <View style={styles.addMoreContainer}>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Email Input */}
            <View style={styles.outerBorder4}>
              <View style={styles.inputContainer4}>
                <Ionicons name="mail" size={wp(5.5)} color="white" style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor="#8BA5A0"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            {/* Create Button */}
            <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
              <Link href= "../HomePage" style={styles.createButtonText}>Create</Link>
            </TouchableOpacity>
            
            <Text style={styles.footerText}>Please take a moment to fill out</Text>
          </View>
          </LinearGradient>
      </View>
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  // Header Container - Contains close button, title, and group name input
    headerContainer: {
    flex: 1,
    marginTop: hp(6),
    overflow: 'hidden',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  gradientBackground: {
    flex: 1,
    position: 'relative',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  closeButton: {
    position: 'absolute',
    top: hp(4),
    left: wp(5),
    width: wp(9.5),
    height: wp(9.5),
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: wp(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    color: 'white',
    fontSize: fs(20),
    fontWeight: '400',
  },
  headerTitle: {
    color: 'white',
    fontSize: fs(30),
    fontWeight: '600',
    textAlign: 'center',
    marginTop: hp(4),
    marginBottom: hp(4),
  },
  // Inner Form Card - Contains all form elements
  formCard: {
    backgroundColor: 'white',
    borderRadius: wp(5),
    padding: wp(2.5),
    marginLeft: 20,
    marginRight: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: hp(4),
  },
  sectionLabel: {
    fontSize: fs(18),
    fontWeight: '600',
    color: '#333333',
    marginTop: hp(1.2),
    marginBottom: hp(0.6),
    paddingLeft: wp(4),
  },
  outerBorder: {          
    borderWidth: wp(2),
    borderColor: 'white',
    borderRadius: wp(3.5),
    marginBottom: hp(2.5),
    marginLeft: wp(4),
    marginRight: wp(4),
  },
  outerBorder1: {          
    borderWidth: wp(2),
    borderColor: 'white',
    borderRadius: wp(3.5),
    marginBottom: hp(0.6),
  },
  outerBorder2: {          
    borderWidth: wp(2),
    borderColor: 'white',
    borderRadius: wp(3.5),
  },
  outerBorder3: {          
    borderWidth: wp(2),
    borderColor: 'white',
    borderRadius: wp(3.5),
  },
  outerBorder4: {          
    borderWidth: wp(2),
    borderColor: 'white',
    borderRadius: wp(3.5),
    marginBottom: hp(6),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a6b66',
    borderRadius: wp(1.3),
    paddingHorizontal: wp(4),
    height: hp(7),
  },
  inputContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a6b66',
    borderRadius: wp(1.3),
    paddingHorizontal: wp(4),
    height: hp(7),
  },
  inputContainer2: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a6b66',
    borderRadius: wp(1.3),
    paddingHorizontal: wp(4),
    height: hp(7),
  },
  inputContainer3: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a6b66',
    borderRadius: wp(1.3),
    paddingHorizontal: wp(4),
    height: hp(7),
  },
  inputContainer4: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a6b66',
    borderRadius: wp(1.3),
    paddingHorizontal: wp(4),
    height: hp(7),
  },
  icon: {
    marginRight: wp(3),
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: fs(15),
    height: '100%',
  },
  addMoreContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: hp(1.8),
  },
  addButton: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(5),
    borderWidth: 2,
    borderColor: '#0D4D4A',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  addButtonText: {
    fontSize: fs(24),
    color: '#0D4D4A',
    fontWeight: '500',
    marginTop: hp(-0.5),
  },
  createButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: wp(6.5),
    paddingVertical: hp(1.2),
    marginHorizontal: wp(15),
    alignItems: 'center',
    marginTop: hp(1.2),
    marginBottom: hp(2.5),
    borderWidth: 2,
    borderColor: '#0D4D4A',
  },
  createButtonText: {
    color: '#0D4D4A',
    fontSize: fs(16),
    fontWeight: '600',
  },
  footerText: {
    textAlign: 'center',
    color: '#999999',
    fontSize: fs(12),
    marginBottom: hp(4),
  },
});