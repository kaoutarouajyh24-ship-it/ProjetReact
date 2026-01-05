import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { useState, useCallback } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { ListLivre, SupprimerLivre ,ILivre} from './requettesAdmin';

export default function ListeDesLivres({ navigation }) {
  const [livres, setLivres] = useState([]);

  const charger = () => {
    setLivres(ListLivre());
  };

  useFocusEffect(
    useCallback(() => {
      charger();
    }, [])
  );

  const supprimer = (id) => {
    Alert.alert(
      'Confirmation',
      'Supprimer cette chambre ?',
      [
        { text: 'Annuler' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            SupprimerLivre(id);
            charger();
          }
        }
      ]
    );
  };
  const modifier=(id) => {
    const tab=ILivre(id);
    navigation.navigate('modifierLivre', { livre: tab });
  }

  return (
    <View style={styles.container}>
    

      {livres.map((c) => (
        <View key={c.id} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
              {c.titre} 
            </Text>

            <View style={styles.actions}>
              <Pressable style={styles.iconBtn} onPress={() => modifier(c.id)}>
                <MaterialIcons name="edit" size={22} color="#2980b9" />
              </Pressable>

              <Pressable onPress={() => supprimer(c.id)} style={styles.iconBtn}>
                <MaterialIcons name="delete" size={22} color="#e74c3c" />
              </Pressable>
            </View>
          </View>
        </View>
      ))}
      <View style={styles.footer}>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9', // fond clair
  },
  btn: {
    backgroundColor: '#1abc9c', // couleur moderne verte/bleue
    padding: 14,
    marginBottom: 20,
    borderRadius: 10,
    shadowColor: '#000',       // ombre
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,               // pour Android
  },
  btnText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',       // ombre
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,              // pour Android
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 6,
    marginLeft: 8,
  },
  delete: {
    color: '#e74c3c',          
    marginTop: 8,
    fontWeight: 'bold',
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
