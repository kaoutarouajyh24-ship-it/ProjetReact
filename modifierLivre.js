import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { ModifierLivre } from './requettesAdmin';

export default function modifierLivre({ navigation,route }) {
  const livre=route.params.livre;
  const [titre, setTitre] = useState(livre[0].titre);
  const [auteur, setAuteur] = useState(livre[0].auteur);
  const [quantite, setQuantite] = useState(livre[0].quantite.toString());
  const [categorie, setCategorie] = useState(livre[0].categorie);
  const [prix, setPrix] = useState(livre[0].prix.toString());

  const enregistrer = () => {
    if (!titre.trim() || !auteur.trim() || isNaN(quantite) || quantite <= 0 || !categorie.trim() || isNaN(prix) || prix <= 0) {
      Alert.alert('Erreur', 'Veuillez saisir des données valides');
      return;
    }

    ModifierLivre({
      titre: titre.trim(),
      auteur: auteur.trim(),
      quantite: parseInt(quantite),
      categorie: categorie.trim(),
      prix: parseFloat(prix),
      id: livre[0].id
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={titre}
        onChangeText={setTitre}
      />

      <TextInput
        style={styles.input}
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
  }
});
