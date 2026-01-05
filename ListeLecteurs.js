import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { useState, useCallback } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { ListEmprunteur, SupprimerEmprunteur ,IEmprunteur } from './requettesAdmin';

export default function ListeLecteurs({ navigation }) {
  const [lecteurs, setLecteurs] = useState([]);

  const charger = () => {
    setLecteurs(ListEmprunteur());
  };

  useFocusEffect(
    useCallback(() => {
      charger();
    }, [])
  );

  const supprimer = (id) => {
    Alert.alert(
      'Confirmation',
      'Supprimer ce lecteur ?',
      [
        { text: 'Annuler' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            SupprimerEmprunteur(id);
            charger();
          }
        }
      ]
    );
  };

  const modifier = (id) => {
    const tab = IEmprunteur(id);
    navigation.navigate('modifierLecteur', { lecteur: tab });
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate('AjouterLecteur')}
      >
        <Text style={styles.btnText}>+ Ajouter un lecteur</Text>
      </Pressable>

      {lecteurs.map((c) => (
        <View key={c.matricule} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
              {c.matricule} : {c.nom} {c.prenom}
            </Text>

            <View style={styles.actions}>
              <Pressable style={styles.iconBtn} onPress={() => modifier(c.matricule)}>
                <MaterialIcons name="edit" size={22} color="#2980b9" />
              </Pressable>
              <Pressable style={styles.iconBtn} onPress={() => supprimer(c.matricule)}>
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
    backgroundColor: '#f9f9f9',
  },
  btn: {
    backgroundColor: '#1abc9c',
    padding: 14,
    marginBottom: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
    alignItems: 'center',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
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
