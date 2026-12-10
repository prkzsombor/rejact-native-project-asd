import { StyleSheet, View, TextInput, Text, ScrollView, useWindowDimensions, FlatList } from 'react-native';
import Bejegyzes from './components/Bejegyzes.jsx';
import { useState, useMemo } from 'react';
import useBejyegyzesek from './hooks/useBejegyzesek.jsx';
import Gomb from './components/Gomb.jsx';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const { bejegyzes1, ujBejegyzes, kedvencValt, betoltve } = useBejyegyzesek();

  const [ujCim, setUjCim] = useState('');
  const [ujHely, setUjHely] = useState('');
  const [ujLeiras, setUjLeiras] = useState('');
  const [kereses, setKereses] = useState('');
  const [szurtElem, setSzurtElem] = useState([]);
  const { width } = useWindowDimensions();
  const columns = width >= 600 ? 2 : 1;

  const adat = useMemo(() => {
    let result = bejegyzes1;

    if (kereses !== '') {
      result = result.filter((b) => {
        b.cim.toLowerCase().includes(kereses.toLowerCase()) || b.hely.toLowerCase().includes(kereses.toLowerCase());
      });
    }

    return result;
  }, [bejegyzes1, kereses]);

  const kedvencek = bejegyzes1.filter((item) => item.kedvenc).length;

  const renderItem = ({ item, index }) => (
    <View style={[styles.card, item.kedvenc && styles.kedvencek]}>
      <Bejegyzes cim={item.cim} hely={item.hely} leiras={item.leiras} key={item.id} url={item.url} />
      <Gomb
        cim="Kedvenc"
        tipus="masodlagos"
        onPress={() => kedvencValt(item.id)}
        style={({ pressed }) => [styles.btnPressed, pressed && { opacity: 0.6 }]}
      >
        <Text>Kedvenc</Text>
      </Gomb>

      <Text>{item.kedvenc ? 'Kedvenc' : 'Nem kedvenc'}</Text>
    </View>
  );
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView>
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
                  <Gomb
                    cim="Keresés"
                    tipus="elsodleges"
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
                  ></Gomb>
                </View>

                <Gomb
                  cim="Csak kedvencek"
                  onPress={() => {
                    setSzurtElem(bejegyzes1.filter((post) => post.kedvenc));
                  }}
                ></Gomb>

                {szurtElem.map((elem) => (
                  <Bejegyzes key={elem.id} cim={elem.cim} hely={elem.hely} leiras={elem.leiras} />
                ))}
                <Text>Többi hasznos infó</Text>
                <View style={styles.stats}>
                  <Text>Bejegyzések száma: {bejegyzes1.length}</Text>
                  <Text>Kedvencek száma: {kedvencek}</Text>
                </View>

                <FlatList
                  data={bejegyzes1}
                  keyExtractor={(item) => item.id}
                  renderItem={renderItem}
                  contentContainerStyle={{
                    flexDirection: columns === 2 ? 'row' : 'column',
                    flexWrap: columns === 2 ? 'wrap' : 'nowrap',
                  }}
                />

                {/* <ScrollView
                  contentContainerStyle={[
                    styles.contentContainerStyle,
                    {
                      flexDirection: columns === 2 ? 'row' : 'column',
                      flexWrap: columns === 2 ? 'wrap' : 'nowrap',
                    },
                  ]}
                >
                  {bejegyzes1.map((bejegyzes) => (
                    <View
                      key={bejegyzes.id}
                      style={[
                        styles.card,
                        bejegyzes.kedvenc && styles.kedvencek,
                        {
                          width: columns === 2 ? '48%' : '100%',
                        },
                      ]}
                    >
                      {bejegyzes.kedvenc ? <Text>*</Text> : null}
                      <View style={styles.layout}>
                        <Bejegyzes
                          key={bejegyzes.id}
                          cim={bejegyzes.cim}
                          hely={bejegyzes.hely}
                          leiras={bejegyzes.leiras}
                          url={bejegyzes.url}
                        />
                        <Gomb
                          cim="Kedvenc"
                          tipus="masodlagos"
                          onPress={() => kedvencValt(bejegyzes.id)}
                          style={({ pressed }) => [styles.btnPressed, pressed && { opacity: 0.6 }]}
                        >
                          <Text>Kedvenc</Text>
                        </Gomb>
                      </View>

                      <Text>{bejegyzes.kedvenc ? 'Kedvenc' : 'Nem kedvenc'}</Text>
                    </View>
                  ))}
                </ScrollView> */}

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
                <Gomb
                  cim="Hozzáadás"
                  onPress={() => {
                    if (ujCim === '' || ujHely === '') return;

                    ujBejegyzes(ujCim, ujHely, ujLeiras);

                    setUjCim('');
                    setUjHely('');
                    setUjLeiras('');
                  }}
                  style={({ pressed }) => [styles.btnPressed, pressed && { opacity: 0.6 }]}
                ></Gomb>
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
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
    width: 300,
    textAlign: 'center',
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

  kedvence: {
    position: 'absolute',
    top: 0,
    left: 0,
  },

  contentContainerStyle: {
    padding: 75,
    gap: 5,
  },
});
