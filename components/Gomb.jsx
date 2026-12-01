import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { szinek, tavolsag, betumeret } from '../theme';

export default function Gomb({ cim, onPress, tipus = 'elsodleges', style }) {
  return (
    <TouchableOpacity style={[styles.gomb, styles[tipus], style]} onPress={onPress}>
      <Text style={styles.szoveg}>{cim}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gomb: {
    padding: tavolsag.kozepes,
    borderRadius: tavolsag.kicsi,
    alignItems: 'center',
    margin: tavolsag.kicsi,
  },
  elsodleges: {
    backgroundColor: szinek.elsodleges,
  },
  masodlagos: {
    backgroundColor: szinek.masodlagos,
  },
  veszelyes: {
    backgroundColor: szinek.veszelyes,
  },
  szoveg: {
    color: szinek.feher,
    fontSize: betumeret.normal,
  },
});
