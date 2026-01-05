import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { signup } from './firebase/auth';

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      const user = await signup(email, password);
      Alert.alert('Succès', `Compte créé pour ${user.email}`);
      navigation.navigate('LoginScreen'); 
    } catch (error) {
      Alert.alert('Erreur Firebase', error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Créer un compte" onPress={handleSignup} />
    </View>
  );
}
