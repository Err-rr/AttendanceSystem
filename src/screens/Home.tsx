import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import ClassCard from '../components/ClassCard';
import { courses, classes, attendanceStats } from '../constants/dummyData';

const Home = () => {
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  const filteredClasses = classes.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const percentage = Math.round(
    (attendanceStats.present / attendanceStats.total) * 100,
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Navbar />

      {/* ===== COURSE DROPDOWN ===== */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Course</Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setOpen(true)}
          activeOpacity={0.7}
        >
          <Text style={styles.dropdownText}>{selectedCourse}</Text>
          <Icon name="chevron-down" size={22} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {/* ===== DROPDOWN MODAL ===== */}
      <Modal transparent visible={open} animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setOpen(false)}
        >
          <View style={styles.modal}>
            {courses.map(course => (
              <TouchableOpacity
                key={course}
                style={styles.option}
                onPress={() => {
                  setSelectedCourse(course);
                  setOpen(false);
                }}
              >
                <Text style={styles.optionText}>{course}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ===== AVAILABLE CLASSES ===== */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Classes</Text>

        <TextInput
          placeholder="Search class..."
          placeholderTextColor="#94a3b8"
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />

        {filteredClasses.map(item => (
          <ClassCard key={item.id} title={item.name} />
        ))}
      </View>

      {/* ===== DAILY STATS ===== */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today’s Attendance</Text>

        <View style={styles.statsRow}>
          <StatCard title="Present %" value={`${percentage}%`} />
          <View style={{ width: 12 }} />
          <StatCard title="Total Students" value={`${attendanceStats.total}`} />
        </View>

        <View style={styles.calendarBox}>
          <Text style={styles.calendarText}>
            📅 Calendar View (Coming Soon)
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#0f172a',
  },

  /* DROPDOWN */
  dropdown: {
  backgroundColor: '#ffffff',
  borderRadius: 12,
  padding: 14,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderWidth: 1.5,
  borderColor: '#7A1E19',
},

  dropdownText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#0f172a',
  },

  /* MODAL */
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: 30,
  },
  modal: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  option: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  optionText: {
    fontSize: 15,
    color: '#0f172a',
  },

  search: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    color: '#0f172a',
  },
  statsRow: {
    flexDirection: 'row',
  },
  calendarBox: {
    backgroundColor: '#ffffff',
    marginTop: 14,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  calendarText: {
    color: '#64748b',
    fontSize: 14,
  },
});
