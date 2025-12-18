import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  Switch,
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  const settingsOptions = [
    {
      id: 1,
      title: 'Notifications',
      icon: 'notifications',
      color: '#FF9500',
      value: notifications,
      onValueChange: setNotifications,
    },
    {
      id: 2,
      title: 'Mode sombre',
      icon: 'moon',
      color: '#5856D6',
      value: darkMode,
      onValueChange: setDarkMode,
    },
    {
      id: 3,
      title: 'Sauvegarde automatique',
      icon: 'save',
      color: '#34C759',
      value: autoSave,
      onValueChange: setAutoSave,
    },
    {
      id: 4,
      title: 'Synchronisation',
      icon: 'cloud',
      color: '#007AFF',
      value: true,
      disabled: true,
    },
  ];

  const quickActions = [
    { id: 1, title: 'Aide', icon: 'help-circle', color: '#8E8E93' },
    { id: 2, title: 'À propos', icon: 'information-circle', color: '#8E8E93' },
    { id: 3, title: 'Se déconnecter', icon: 'log-out', color: '#FF3B30' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="settings" size={70} color="#8E8E93" />
        <Text style={styles.title}>⚙ Paramètres</Text>
        <Text style={styles.subtitle}>Personnalisez votre expérience</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Préférences</Text>
        {settingsOptions.map((item) => (
          <View key={item.id} style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon} size={22} color={item.color} />
              </View>
              <Text style={styles.settingText}>{item.title}</Text>
            </View>
            {!item.disabled ? (
              <Switch
                value={item.value}
                onValueChange={item.onValueChange}
                trackColor={{ false: '#767577', true: item.color }}
                thumbColor={item.value ? '#fff' : '#f4f3f4'}
              />
            ) : (
              <Ionicons name="lock-closed" size={20} color="#C7C7CC" />
            )}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        {quickActions.map((item) => (
          <TouchableOpacity key={item.id} style={styles.actionItem}>
            <View style={styles.actionLeft}>
              <Ionicons name={item.icon} size={24} color={item.color} />
              <Text style={[
                styles.actionText,
                item.color === '#FF3B30' && styles.dangerText
              ]}>
                {item.title}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="information-circle-outline" size={30} color="#007AFF" />
        <View style={styles.infoContent}>
          <Text style={styles.infoTitle}>Informations de l'application</Text>
          <Text style={styles.infoDescription}>
            Version 1.0.0 • Dernière mise à jour : 15/12/2024
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Retour à l'accueil</Text>
      </TouchableOpacity>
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
    paddingTop: 30,
    paddingBottom: 20,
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
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    color: '#1C1C1E',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionText: {
    fontSize: 16,
    color: '#1C1C1E',
  },
  dangerText: {
    color: '#FF3B30',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 20,
    borderRadius: 15,
    gap: 15,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 5,
  },
  infoDescription: {
    fontSize: 14,
    color: '#8E8E93',
  },
  backButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});