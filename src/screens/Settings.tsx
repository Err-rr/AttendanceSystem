import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const Settings = () => {
  return (
    <View style={styles.container}>

      {/* ===== HEADER (LIKE HOME) ===== */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Image
          source={require('../assets/dtu.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* ===== SETTINGS OPTIONS ===== */}
      <TouchableOpacity style={styles.item}>
        <View style={styles.row}>
          <Icon name="person-outline" size={20} color="#7A1E19" />
          <Text style={styles.itemText}>Profile Settings</Text>
        </View>
        <Icon name="chevron-forward" size={18} color="#7A1E19" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <View style={styles.row}>
          <Icon name="phone-portrait-outline" size={20} color="#7A1E19" />
          <Text style={styles.itemText}>Device Settings</Text>
        </View>
        <Icon name="chevron-forward" size={18} color="#7A1E19" />
      </TouchableOpacity>

      {/* ===== LOGOUT ===== */}
      <TouchableOpacity style={[styles.item, styles.logout]}>
        <View style={styles.row}>
          <Icon name="log-out-outline" size={20} color="#7A1E19" />
          <Text style={styles.logoutText}>Logout</Text>
        </View>
      </TouchableOpacity>

    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#7A1E19',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
  },
  logo: {
    width: 40,
    height: 40,
  },

  /* ITEMS */
  item: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6B3B1',
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemText: {
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '500',
  },

  /* LOGOUT */
  logout: {
    marginTop: 20,
    borderColor: '#7A1E19',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7A1E19',
  },
});
