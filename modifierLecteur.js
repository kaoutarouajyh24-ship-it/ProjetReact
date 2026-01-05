import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { ModifierEmprunteur } from './requettesAdmin';

export default function ModifierLelcteur({ navigation,route }) {
  const lecteur=route.params.lecteur;
   const [matricule, setMatricule] = useState(lecteur[0].matricule);
  const [nom, setNom] = useState(lecteur[0].nom);
  const [prenom, setPrenom] = useState(lecteur[0].prenom);
  const [email, setEmail] = useState(lecteur[0].email);
  const [telephone, setTelephone] = useState(lecteur[0].telephone);
    const enregistrer = () => {
    if (!nom.trim() || !prenom.trim() || !email.trim() || !telephone.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir des données valides');
      return;
    }
    ModifierEmprunteur({
        matricule: matricule.trim(),
      nom: nom.trim(),
      prenom: prenom.trim(),
        email: email.trim(),
        telephone: telephone.trim()
    });
    navigation.goBack();
    };
    return (
    <View style={styles.container}>
        <TextInput
        style={styles.input}
        value={matricule}
        onChangeText={setMatricule}
      />
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
      />
        <TextInput
        style={styles.input}
        value={prenom}
        onChangeText={setPrenom}
        />
        <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />    
        <TextInput
        style={styles.input}
        value={telephone}
        onChangeText={setTelephone}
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
    backgroundColor: '#fff',
    },
    input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    },
    btn: {
    backgroundColor: '#2e86de',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    },
    btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    },
});