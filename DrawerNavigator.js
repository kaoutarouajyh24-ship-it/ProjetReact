import { createDrawerNavigator } from '@react-navigation/drawer';

import Acceuil from './Acceuil';
import ListeLecteurs from './ListeLecteurs';
import AjoutLecteur from './AjoutLecteur';
import ModifierLecteur from './modifierLecteur';

import ListeDesLivres from './ListeDesLivres';
import AjoutLivre from './AjoutLivre';
import ModifierLivre from './modifierLivre';

import Emprunter from './emprunter';
import RetourLivres from './RetourLivres';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1abc9c' },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen name="Accueil" component={Acceuil} />

      <Drawer.Screen
        name="ListeLecteurs"
        component={ListeLecteurs}
        options={{ title: 'Gestion des Lecteurs' }}
      />

      <Drawer.Screen
        name="AjouterLecteur"
        component={AjoutLecteur}
        options={{ title: 'Ajouter Lecteur' }}
      />

      <Drawer.Screen
        name="ListeLivres"
        component={ListeDesLivres}
        options={{ title: 'Gestion des Livres' }}
      />

      <Drawer.Screen
        name="AjouterLivre"
        component={AjoutLivre}
        options={{ title: 'Ajouter Livre' }}
      />

      <Drawer.Screen name="Emprunter" component={Emprunter} />
      <Drawer.Screen name="RetourLivres" component={RetourLivres} />
    </Drawer.Navigator>
  );
}
