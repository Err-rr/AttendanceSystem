import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Navbar from '../components/Navbar';

const classes = ['CS101', 'CS201', 'CS301'];

const dummyRecords = [
  { id: '1', name: 'Sinu', status: 'Present' },
  { id: '2', name: 'Shivam', status: 'Absent' },
  { id: '3', name: 'Anubhav', status: 'Present' },
];

const Records = () => {
  const [selectedClass, setSelectedClass] = useState(classes[0]);

  return (
    <View style={styles.container}>
      <Navbar />

      <View style={styles.content}>
        <Text style={styles.title}>Attendance Records</Text>

        {/* Class Dropdown */}
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>{selectedClass}</Text>
          <Icon name="chevron-down" size={22} color="#7A1E19" />
        </TouchableOpacity>

        {/* Date Range */}
        <View style={styles.dateRow}>
          <TouchableOpacity style={styles.dateBox}>
            <Icon name="calendar-outline" size={18} color="#7A1E19" />
            <Text style={styles.dateText}>From Date</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dateBox}>
            <Icon name="calendar-outline" size={18} color="#7A1E19" />
            <Text style={styles.dateText}>To Date</Text>
          </TouchableOpacity>
        </View>

        {/* Records List */}
        <FlatList
          data={dummyRecords}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.recordRow}>
              <Text style={styles.name}>{item.name}</Text>
              <Text
                style={[
                  styles.status,
                  { color: item.status === 'Present' ? '#16a34a' : '#dc2626' },
                ]}
              >
                {item.status}
              </Text>
            </View>
          )}
        />

        {/* Actions */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.outlineButton}>
            <Icon name="cloud-upload-outline" size={18} color="#7A1E19" />
            <Text style={styles.outlineText}>Upload</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.outlineButton}>
            <Icon name="create-outline" size={18} color="#7A1E19" />
            <Text style={styles.outlineText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Records;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
    color: '#1f2937',
  },

  /* Dropdown */
  dropdown: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#7A1E19',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
  },

  /* Date */
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  dateBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    width: '48%',
    borderWidth: 1,
    borderColor: '#D6B3B1',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateText: {
    color: '#1f2937',
  },

  /* Records */
  recordRow: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#D6B3B1',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  name: {
    fontWeight: '500',
    color: '#1f2937',
  },
  status: {
    fontWeight: '600',
  },

  /* Actions */
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  outlineButton: {
    width: '48%',
    borderWidth: 1.5,
    borderColor: '#7A1E19',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  outlineText: {
    color: '#7A1E19',
    fontWeight: '600',
  },
});
