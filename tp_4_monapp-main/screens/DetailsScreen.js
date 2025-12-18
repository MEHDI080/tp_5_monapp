import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailsScreen({ route, navigation }) {
  const { id, user, message } = route.params || {};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="document-text" size={70} color="#34C759" />
        <Text style={styles.title}>📄 Écran de Détails</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informations Reçues</Text>
        
        <View style={styles.infoItem}>
          <Ionicons name="finger-print" size={20} color="#007AFF" />
          <Text style={styles.infoLabel}>ID :</Text>
          <Text style={styles.infoValue}>{id || 'Non spécifié'}</Text>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="person" size={20} color="#007AFF" />
          <Text style={styles.infoLabel}>Utilisateur :</Text>
          <Text style={styles.infoValue}>{user || 'Non spécifié'}</Text>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="chatbubble" size={20} color="#007AFF" />
          <Text style={styles.infoLabel}>Message :</Text>
          <Text style={styles.infoValue}>{message || 'Aucun message'}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.backButton]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
          <Text style={styles.actionButtonText}>Retour</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.homeButton]}
          onPress={() => navigation.navigate('Accueil')}
        >
          <Ionicons name="home" size={24} color="white" />
          <Text style={styles.actionButtonText}>Accueil</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.note}>
        <Text style={styles.noteText}>
          Les données sont passées via les paramètres de navigation.
          Essayez de passer différentes valeurs depuis l'écran d'accueil.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginTop: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 25,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 10,
  },
  infoLabel: {
    fontSize: 16,
    color: '#8E8E93',
    width: 100,
  },
  infoValue: {
    fontSize: 16,
    color: '#1C1C1E',
    fontWeight: '500',
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    marginHorizontal: 20,
    gap: 15,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    gap: 8,
  },
  backButton: {
    backgroundColor: '#FF3B30',
  },
  homeButton: {
    backgroundColor: '#007AFF',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  note: {
    backgroundColor: '#FFF3CD',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFEAA7',
  },
  noteText: {
    color: '#856404',
    fontSize: 14,
    lineHeight: 20,
  },
});