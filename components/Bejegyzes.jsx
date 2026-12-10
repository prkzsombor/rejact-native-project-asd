import { View, Text, StyleSheet, Image } from 'react-native';
import Gomb from './Gomb';

export default function Bejegyzes({ cim, hely, leiras, url }) {
  return (
    <View>
      {url ? <Image source={{ uri: url }} style={styles.kep} /> : null}
      <Text style={styles.address}>
        Cím: {cim}
        {'\n'}
        <Text style={styles.location}>Helyszín: {hely}</Text>
      </Text>

      {leiras ? <Text numberOfLines={2}>{leiras}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 5,
    margin: 5,
    borderRadius: 10,
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: 'green',
  },

  address: {
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
  },

  location: {
    color: 'grey',
  },

  layout: {
    flexDirection: 'row',
  },

  kep: {
    width: 100,
    height: 160,
    resizeMode: 'cover',
  },
});
