import { StyleSheet, View, TextInput, Text, Pressable } from 'react-native';
import Bejegyzes from './components/Bejegyzes.jsx';
import { useState } from 'react';
import useBejyegyzesek from './hooks/useBejegyzesek.jsx';

export default function App() {
  const { bejegyzes1, ujBejegyzes, kedvencValt, betoltve } = useBejyegyzesek();

  const [ujCim, setUjCim] = useState('');
  const [ujHely, setUjHely] = useState('');
  const [ujLeiras, setUjLeiras] = useState('');
  const [kereses, setKereses] = useState('');
  const [szurtElem, setSzurtElem] = useState([]);

  const kedvencek = bejegyzes1.filter((item) => item.kedvenc).length;
  return (
    <View style={styles.container}>
      {!betoltve ? (
        <Text>Adatok betöltése:</Text>
      ) : (
        <>
          <Text>Keresési feltételek:</Text>
          <View style={styles.stats}>
            <TextInput
              style={styles.TextInputStyle}
              value={kereses}
              onChangeText={setKereses}
              placeholder="Adja meg a keresés feltételét:"
            />
            <Pressable
              title=""
              style={({ pressed }) => [styles.btnPressed, pressed && { opacity: 0.6 }]}
              onPress={() => {
                if (kereses === '') return;
                setSzurtElem(
                  bejegyzes1.filter(
                    (post) =>
                      post.cim.toLowerCase().includes(kereses.toLowerCase()) ||
                      post.hely.toLowerCase().includes(kereses.toLowerCase()),
                  ),
                );
              }}
            >
              <Text>Keresés</Text>
            </Pressable>
          </View>

          <Pressable
            title="Csak kedvencek"
            onPress={() => {
              setSzurtElem(bejegyzes1.filter((post) => post.kedvenc));
            }}
          >
            <Text>Csak kedvencek</Text>
          </Pressable>

          {szurtElem.map((elem) => (
            <Bejegyzes key={elem.id} cim={elem.cim} hely={elem.hely} leiras={elem.leiras} />
          ))}
          <Text>Többi hasznos infó</Text>
          <View style={styles.stats}>
            <Text>Bejegyzések száma: {bejegyzes1.length}</Text>
            <Text>Kedvencek száma: {kedvencek}</Text>
          </View>

          {bejegyzes1.map((bejegyzes) => (
            <View key={bejegyzes.id} style={[styles.card, bejegyzes.kedvenc && styles.kedvencek]}>
              <View style={styles.layout}>
                <Bejegyzes key={bejegyzes.id} cim={bejegyzes.cim} hely={bejegyzes.hely} leiras={bejegyzes.leiras} />
                <Pressable
                  onPress={() => kedvencValt(bejegyzes.id)}
                  style={({ pressed }) => [styles.btnPressed, pressed && { opacity: 0.6 }]}
                >
                  <Text>Kedvenc</Text>
                </Pressable>
              </View>

              <Text>{bejegyzes.kedvenc ? 'Kedvenc' : 'Nem kedvenc'}</Text>
            </View>
          ))}

          <TextInput
            style={[styles.TextInputStyle, ujCim.trim() === '' && styles.isEmpty]}
            value={ujCim}
            onChangeText={setUjCim}
            placeholder="Adja meg az új bejegyzés címét: "
          />
          <TextInput
            style={[styles.TextInputStyle, ujHely.trim() === '' && styles.isEmpty]}
            value={ujHely}
            onChangeText={setUjHely}
            placeholder="Adja meg az új bejegyzés helyét: "
          />
          <TextInput
            style={styles.TextInputStyle}
            value={ujLeiras}
            onChangeText={setUjLeiras}
            placeholder="Adja meg az új bejegyzés leírását: "
          />
          <Pressable
            title=""
            onPress={() => {
              if (ujCim === '' || ujHely === '') return;

              ujBejegyzes(ujCim, ujHely, ujLeiras);

              setUjCim('');
              setUjHely('');
              setUjLeiras('');
            }}
            style={({ pressed }) => [styles.btnPressed, pressed && { opacity: 0.6 }]}
          >
            <Text>Hozzáadás</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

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
  },

  kedvencek: {
    borderColor: 'orange',
    borderWidth: 3,
  },

  layout: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 1,
  },

  inputField: {
    flex: 1,
  },

  btnWidth: {
    width: 70,
  },

  TextInputStyle: {
    borderStyle: 'solid',
    borderWidth: 1,
    padding: 5,
    borderRadius: 10,
  },

  btnPressed: {
    opacity: 0.5,
  },

  isEmpty: {
    borderStyle: 'solid',
    borderWidth: 2,
    borderColor: 'red',
  },
});
