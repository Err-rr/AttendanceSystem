import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const Navbar = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.name}>Dr. Baldev Pathak</Text>
        <Text style={styles.sub}>Professor · ME</Text>
      </View>

      {}
      <Image
        source={require('../assets/dtu.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  container: {
    height: 72,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#7A1E19',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  sub: {
    fontSize: 12,
    color: '#6b7280',
  },
  logo: {
    width: 44,
    height: 44,
  },
});
