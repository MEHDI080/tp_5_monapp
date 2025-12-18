import React from 'react';
import { 
  View, 
  Text, 
  Button, 
  StyleSheet, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="home" size={60} color="#007AFF" />
        <Text style={styles.title}>🏠 Écran d'Accueil</Text>
        <Text style={styles.subtitle}>Bienvenue dans votre application !</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => navigation.navigate('Details', { 
            id: 42,
            user: 'MEHDI AZDDOU',
            message: 'Bienvenue aux détails!' 
          })}
        >
          <Ionicons name="information-circle" size={24} color="white" />
          <Text style={styles.buttonText}>Voir les détails</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="person" size={24} color="white" />
          <Text style={styles.buttonText}>Mon profil</Text>
        </TouchableOpacity>

        <Button
          title="Aller aux paramètres"
          onPress={() => navigation.navigate('Paramètres')}
          color="#8E8E93"
        />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Cette application démontre la navigation avec React Navigation.
          Utilisez les boutons pour naviguer entre les écrans.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 5,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 15,
    marginBottom: 30,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 10,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#5856D6',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  infoText: {
    color: '#3C3C43',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});