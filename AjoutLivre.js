import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { AjouterLivre } from './requettesAdmin';

export default function AjoutLivre({ navigation }) {
  const [titre, setTitre] = useState('');
  const [auteur, setAuteur] = useState('');
  const [quantite, setQuantite] = useState('');
  const [categorie, setCategorie] = useState('');
  const [prix, setPrix] = useState('');

  const enregistrer = () => {
    if (!titre.trim() || !auteur.trim() || isNaN(quantite) || quantite <= 0 || !categorie.trim() || isNaN(prix) || prix <= 0) {
      Alert.alert('Erreur', 'Veuillez saisir des données valides');
      return;
    }

    AjouterLivre({
      titre: titre.trim(),
      auteur: auteur.trim(),
      quantite: parseInt(quantite),
      categorie: categorie.trim(),
      prix: parseFloat(prix)
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Titre"
        value={titre}
        onChangeText={setTitre}
      />

      <TextInput
        style={styles.input}
        placeholder="Auteur"
        value={auteur}
        onChangeText={setAuteur}
      />

      <TextInput
        style={styles.input}
        placeholder="Quantité"
        keyboardType="numeric"
        value={quantite}
        onChangeText={setQuantite}
      />

      <TextInput
        style={styles.input}
        placeholder="Catégorie"
        value={categorie}
        onChangeText={setCategorie}
      />

      <TextInput
        style={styles.input}
        placeholder="Prix"
        keyboardType="numeric"
        value={prix}
        onChangeText={setPrix}
      />

      <Pressable style={styles.btn} onPress={enregistrer}>
        <Text style={styles.btnText}>Enregistrer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  },
  btn: {
    backgroundColor: '#2e86de',
    padding: 12,
    borderRadius: 5
  },
  btnText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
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
