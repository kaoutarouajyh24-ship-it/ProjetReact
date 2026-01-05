import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ListLivre } from './requettesAdmin';

export default function Acceuil() {
  const navigation = useNavigation();
  const livres = ListLivre();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue à la bibliothèque</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
        {livres.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.text}>{item.titre}</Text>
            <Text style={styles.subText}>{item.auteur}</Text>

            <View style={styles.btnContainer}>
              <Pressable
                style={styles.btn}
                onPress={() =>
                  navigation.navigate('Emprunter', { id: item.id })
                }
              >
                <Text style={styles.btnText}>Emprunter</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

     
      <View style={styles.footer}>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    color: '#333',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },

  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },

  subText: {
    fontSize: 14,
    color: '#777',
    marginBottom: 10,
  },

  btnContainer: {
    alignItems: 'center',
    marginTop: 10,
  },

  btn: {
    backgroundColor: '#1abc9c',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 10,
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    height: 60,
  },

  
});
