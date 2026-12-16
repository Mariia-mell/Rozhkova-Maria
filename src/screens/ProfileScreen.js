import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Профиль</Text>

        {/* Карточка пользователя */}
        <View style={styles.userCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarLetter}>М</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Мария Рожкова</Text>
            <Text style={styles.userRole}>Владелец Газявы</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Моя семья</Text>

        {/* Карточка питомца */}
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => navigation.navigate('Pets')}
        >
          <View style={styles.menuIconBox}>
            <Ionicons name="paw-outline" size={20} color="#1C1C1E" />
          </View>
          <View style={styles.menuText}>
            <Text style={styles.menuTitle}>Газява</Text>
            <Text style={styles.menuSub}>Британская короткошёрстная</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>

        {/* Карточка уведомлений */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.menuIconBox}>
            <Ionicons name="notifications-outline" size={20} color="#1C1C1E" />
          </View>
          <View style={styles.menuText}>
            <Text style={styles.menuTitle}>Уведомления</Text>
            <Text style={styles.menuSub}>Напоминания активны</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F7' },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#1C1C1E', marginBottom: 16 },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F3D8EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarLetter: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  userInfo: { flex: 1 },
  userName: { fontSize: 18, fontWeight: '700', color: '#1C1C1E' },
  userRole: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1C1C1E', marginBottom: 12 },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  menuIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F5F5F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuText: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  menuSub: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
});
