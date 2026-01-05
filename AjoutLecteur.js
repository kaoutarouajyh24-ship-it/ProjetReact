import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { AjouterEmprunteur } from './requettesAdmin';

export default function AjoutLecteur({ navigation }) {
  const [matricule, setMatricule] = useState('');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  

  const enregistrer = () => {
    if (!matricule.trim() || !nom.trim() || !prenom.trim() || !email.trim() || !telephone.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir des données valides');
      return;
    }

    AjouterEmprunteur({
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
        placeholder="Matricule"     
        value={matricule}
        onChangeText={setMatricule}
      />
      <TextInput
        style={styles.input}
        placeholder="Nom"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Prénom"
        value={prenom}
        onChangeText={setPrenom}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Téléphone"
        value={telephone}
        onChangeText={setTelephone}
      />
        <Pressable style={styles.btn} onPress={enregistrer}>
        <Text style={styles.btnText}>Enregistrer</Text>
      </Pressable>
      <View style={styles.footer}>
       </View>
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
