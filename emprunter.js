import { Text, View, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { EmprunterLivre, CreateEmpruntLivres, ILivre, decrementerQuantiteLivre, verifierEmprunteur } from './requettesAdmin';

export default function Emprunter({ navigation, route }) {
  const idLivre = route.params.id;
  const [matricule, setMatricule] = useState('');

  useEffect(() => {
    CreateEmpruntLivres();
  }, []);

  const enregistrer = () => {
    if (!matricule.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir un matricule valide');
      return;
    }

    if (verifierEmprunteur(matricule) === 0) {
      Alert.alert('Erreur', 'Vérifiez votre matricule, il n’existe pas');
      return;
    }

    if (ILivre(idLivre).quantite === 0) {
      Alert.alert('Erreur', 'Livre non disponible');
      return;
    }

    const dateActuelle = new Date().toISOString().split('T')[0];

    EmprunterLivre({
      matricule: matricule.trim(),
      id: parseInt(idLivre),
      dateEmpe: dateActuelle,
      dateRe: null
    });

    decrementerQuantiteLivre(idLivre);
    Alert.alert('Succès', 'Emprunt enregistré avec succès !');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emprunter le livre</Text>

      <TextInput
        style={styles.input}
        placeholder="Entrez votre Matricule"
        value={matricule}
        onChangeText={setMatricule}
      />

      <Pressable style={styles.btn} onPress={enregistrer}>
        <Text style={styles.btnText}>Enregistrer</Text>
      </Pressable>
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
    color: '#333',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  btn: {
    backgroundColor: '#1abc9c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
