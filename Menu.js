import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { signOut } from 'firebase/auth';
import { auth } from './firebase/firebaseConfig';

export default function Menu() {
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      alert(error.message);
    }
  };
  

  return (
    <ScrollView contentContainerStyle={styles.container}>

    <Pressable style={styles.backBtn} onPress={handleLogout}>
  <Text style={styles.backText}>← </Text>
</Pressable>



      <Text style={styles.title}>Gestion de la Bibliothèque</Text>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('ListeLivres')}>
        <Text style={styles.btnText}>📚 Liste des Livres</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('AjouterLivre')}>
        <Text style={styles.btnText}>➕ Ajouter un Livre</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('ListeLecteurs')}>
        <Text style={styles.btnText}>👤 Liste des Lecteurs</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('AjouterLecteur')}>
        <Text style={styles.btnText}>➕ Ajouter un Lecteur</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('Acceuil')}>
        <Text style={styles.btnText}>📖 Emprunter un Livre</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('RetourLivres')}>
        <Text style={styles.btnText}>🔁 Retour des Livres</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 90,
    paddingHorizontal: 20,
    backgroundColor: '#f4f6f8',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#333',
  },

  btn: {
    backgroundColor: '#1abc9c',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backBtn: {
  position: 'absolute',
  top: 40,
  left: 20,
  zIndex: 10,
},

backText: {
  fontSize: 40,
  color: '#333',
  fontWeight: 'bold',
},



});

