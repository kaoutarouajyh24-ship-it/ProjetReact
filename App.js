import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebaseConfig";

import ListeDesLivres from './ListeDesLivres';
import AjoutLivre from './AjoutLivre';
import AjoutLecteur from './AjoutLecteur';
import ModifierLivre from './modifierLivre';
import ListeLecteurs from './ListeLecteurs';
import ModifierLecteur from './modifierLecteur';
import Acceuil from './Acceuil';
import Emprunter from './emprunter';
import RetourLivres from './RetourLivres';
import Login from './Login';
import Menu from './Menu';

import { CreateEmprunteur } from './requettesAdmin';

const Stack = createNativeStackNavigator();

export default function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CreateEmprunteur(); 

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer >
      <Stack.Navigator>

       
        {!user ? (
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Menu"
              component={Menu}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Acceuil"
              component={Acceuil}
              options={{ title: 'Accueil' }}
            />

            <Stack.Screen
              name="ListeLecteurs"
              component={ListeLecteurs}
              options={{ title: 'Liste des Lecteurs' }}
            />
       
            <Stack.Screen
              name="AjouterLecteur"
              component={AjoutLecteur}
              options={{ title: 'Ajouter un Lecteur' }}
            />
            <Stack.Screen
              name="modifierLecteur"
              component={ModifierLecteur}
              options={{ title: 'Modifier un Lecteur' }}
            />
            <Stack.Screen
              name="ListeLivres"
              component={ListeDesLivres}
              options={{ title: 'Liste des Livres' }}
            />
            <Stack.Screen
              name="AjouterLivre"
              component={AjoutLivre}
              options={{ title: 'Ajouter un Livre' }}
            />
            <Stack.Screen
              name="modifierLivre"
              component={ModifierLivre}
              options={{ title: 'Modifier un Livre' }}
            />
            <Stack.Screen
              name="Emprunter"
              component={Emprunter}
              options={{ title: 'Emprunter un Livre' }}
            />
            <Stack.Screen
              name="RetourLivres"
              component={RetourLivres}
              options={{ title: 'Retour des Livres' }}
            />
          </>
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
