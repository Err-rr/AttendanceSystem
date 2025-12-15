import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const students = [
  { id: '1', name: 'Sinu', percent: 92 },
  { id: '2', name: 'Shivam', percent: 85 },
  { id: '3', name: 'Anubhav', percent: 80 },
];

const Classroom = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Classroom</Text>

      {/* Weekly Timetable */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Icon name="calendar-outline" size={18} color="#7A1E19" />
          <Text style={styles.cardTitle}>Weekly Timetable</Text>
        </View>
        <Text style={styles.cardText}>Mon – Fri · 10:00 AM – 11:00 AM</Text>
        <Text style={styles.cardSubText}>Holidays are pre-marked</Text>
      </View>

      {/* Actions */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.outlineButton}>
          <Icon name="close-circle-outline" size={18} color="#7A1E19" />
          <Text style={styles.outlineButtonText}>Cancel Today</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filledButton}>
          <Icon name="camera-outline" size={18} color="#ffffff" />
          <Text style={styles.filledButtonText}>Mark Attendance</Text>
        </TouchableOpacity>
      </View>

      {/* Metrics */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Icon name="stats-chart-outline" size={18} color="#7A1E19" />
          <Text style={styles.cardTitle}>This Week</Text>
        </View>
        <Text style={styles.cardText}>Classes Conducted: 4</Text>
      </View>

      {/* Student Report */}
      <Text style={styles.subTitle}>Student Report</Text>

      <FlatList
        data={students}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.studentRow}>
            <Text style={styles.studentName}>{item.name}</Text>
            <Text style={styles.studentPercent}>{item.percent}%</Text>
          </View>
        )}
      />
    </View>
  );
};

export default Classroom;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 12,
  },

  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginVertical: 10,
  },

  /* Cards */
  card: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6B3B1',
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7A1E19',
  },

  cardText: {
    fontSize: 14,
    color: '#1f2937',
  },

  cardSubText: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },

  /* Actions */
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  outlineButton: {
    width: '48%',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#7A1E19',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  outlineButtonText: {
    color: '#7A1E19',
    fontWeight: '600',
  },

  filledButton: {
    width: '48%',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#7A1E19',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  filledButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },

  /* Student list */
  studentRow: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5C9C7',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  studentName: {
    fontSize: 14,
    color: '#1f2937',
  },

  studentPercent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7A1E19',
  },
});
