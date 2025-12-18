import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity,
  ScrollView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Importez votre image (assurez-vous que le chemin est correct)
// Si votre image est dans le dossier assets à la racine :
import myPhoto from '../assets/mev.jpg';
// Ou si vous avez une structure différente, ajustez le chemin

export default function ProfileScreen({ navigation }) {
  // Vos informations personnelles
  const userInfo = {
    name: 'Mehdi Azddou',
    title: 'Développeur React Native',
    location: 'Casablanca, Maroc',
    email: 'mehdi.azddou@example.com',
    phone: '+212 6 XX XX XX XX',
    bio: 'Passionné par le développement mobile et les technologies modernes. Actuellement en train de perfectionner mes compétences en React Native pour créer des applications innovantes et performantes.',
  };

  const userStats = [
    { label: 'Projets', value: '8', icon: 'folder' },
    { label: 'TPs Réalisés', value: '15', icon: 'school' },
    { label: 'Étoiles', value: '42', icon: 'star' },
    { label: 'Abonnés', value: '127', icon: 'people' },
  ];

  const userSkills = ['React Native', 'JavaScript', 'React', 'Node.js', 'Firebase', 'UI/UX', 'Git'];

  const socialLinks = [
    { platform: 'GitHub', icon: 'logo-github', color: '#333', username: 'mehdiazddou' },
    { platform: 'LinkedIn', icon: 'logo-linkedin', color: '#0077B5', username: 'mehdi-azddou' },
    { platform: 'Twitter', icon: 'logo-twitter', color: '#1DA1F2', username: '@mehdiazddou' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* En-tête du profil */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {/* Utilisation de votre image locale */}
          <Image
            source={myPhoto}
            style={styles.avatar}
            onError={(error) => console.log('Erreur de chargement de l\'image:', error)}
          />
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="camera" size={20} color="white" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.userName}>{userInfo.name}</Text>
        <Text style={styles.userTitle}>{userInfo.title}</Text>
        <Text style={styles.userLocation}>
          <Ionicons name="location" size={16} color="#8E8E93" /> {userInfo.location}
        </Text>
      </View>

      {/* Statistiques */}
      <View style={styles.statsContainer}>
        {userStats.map((stat, index) => (
          <View key={index} style={styles.statItem}>
            <Ionicons name={stat.icon} size={24} color="#007AFF" />
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Informations de contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations de contact</Text>
        
        <View style={styles.contactItem}>
          <Ionicons name="mail" size={22} color="#007AFF" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>{userInfo.email}</Text>
          </View>
        </View>

        <View style={styles.contactItem}>
          <Ionicons name="call" size={22} color="#007AFF" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Téléphone</Text>
            <Text style={styles.contactValue}>{userInfo.phone}</Text>
          </View>
        </View>

        <View style={styles.contactItem}>
          <Ionicons name="calendar" size={22} color="#007AFF" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Membre depuis</Text>
            <Text style={styles.contactValue}>Janvier 2024</Text>
          </View>
        </View>
      </View>

      {/* À propos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>À propos de moi</Text>
        <Text style={styles.aboutText}>
          {userInfo.bio}
        </Text>
      </View>

      {/* Compétences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mes compétences</Text>
        <View style={styles.skillsContainer}>
          {userSkills.map((skill, index) => (
            <TouchableOpacity key={index} style={styles.skillTag}>
              <Text style={styles.skillText}>{skill}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Réseaux sociaux */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mes réseaux sociaux</Text>
        {socialLinks.map((social, index) => (
          <TouchableOpacity key={index} style={styles.socialItem}>
            <View style={[styles.socialIcon, { backgroundColor: social.color }]}>
              <Ionicons name={social.icon} size={24} color="white" />
            </View>
            <View style={styles.socialInfo}>
              <Text style={styles.socialPlatform}>{social.platform}</Text>
              <Text style={styles.socialUsername}>{social.username}</Text>
            </View>
            <Ionicons name="open-outline" size={20} color="#C7C7CC" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Boutons d'action */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.primaryButton}>
          <Ionicons name="chatbubble" size={20} color="white" />
          <Text style={styles.primaryButtonText}>Me contacter</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#007AFF" />
          <Text style={styles.secondaryButtonText}>Retour</Text>
        </TouchableOpacity>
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
    paddingTop: 40,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#007AFF',
    resizeMode: 'cover', // Assure que l'image couvre toute la zone
  },
  editButton: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    backgroundColor: '#007AFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 5,
  },
  userTitle: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 5,
  },
  userLocation: {
    fontSize: 16,
    color: '#8E8E93',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -25,
    marginHorizontal: 20,
    marginBottom: 30,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    minWidth: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 20,
    borderRadius: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
    gap: 15,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 16,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  aboutText: {
    fontSize: 15,
    color: '#3C3C43',
    lineHeight: 22,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  skillTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  skillText: {
    color: '#007AFF',
    fontWeight: '500',
  },
  socialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
    gap: 15,
  },
  socialIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialInfo: {
    flex: 1,
  },
  socialPlatform: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  socialUsername: {
    fontSize: 14,
    color: '#8E8E93',
  },
  actionsContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginBottom: 30,
    gap: 15,
  },
  primaryButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    gap: 10,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#007AFF',
    gap: 10,
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});