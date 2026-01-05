import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { useState, useCallback } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { ListEmprunts, RetournerLivre ,ILivre,incrementerQuantiteLivre} from './requettesAdmin';

export default function RetourLivres() {
  const [emprunts, setEmprunts] = useState([]);

  const charger = () => {
    setEmprunts(ListEmprunts()); 
  };

  useFocusEffect(
    useCallback(() => {
      charger();
    }, [])
  );

  const retournerLivres = (matricule, id, dateEmpe) => {
    
            const dateRetour = new Date().toISOString().split('T')[0];
            RetournerLivre({dateRe: dateRetour, matricule:matricule, id:id, dateEmpe:dateEmpe}); 
            incrementerQuantiteLivre(id);
            charger();
          
        
      
    
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Retour des livres</Text>
      {emprunts.map((e, index) => (
        <View key={`${e.matricule}-${e.id}-${index}`} style={styles.card}>
          <View style={styles.row}>
            <View style={styles.info}>
              <Text style={styles.text}>Matricule : {e.matricule}</Text>
              <Text style={styles.text}>Livre : {ILivre(e.id)[0].titre}</Text>
              <Text style={styles.text}>Emprunt : {e.dateEmpe}</Text>
              <Text style={styles.text}>
                Retour : {e.dateRe ? e.dateRe : 'Non rendu'}
              </Text>
            </View>
            <Pressable
              style={styles.btnRetour}
              onPress={() => retournerLivres(e.matricule, e.id, e.dateEmpe)}
            >
              <MaterialIcons name="check-circle" size={28} color="#fff" />
            </Pressable>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: '#333',
    marginBottom: 3,
  },
  btnRetour: {
    backgroundColor: '#1abc9c',
    padding: 10,
    borderRadius: 50,
  },
});
