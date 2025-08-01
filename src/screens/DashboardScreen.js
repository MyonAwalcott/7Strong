import React, { useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { theme, ROOM_NUMBERS } from '../constants/theme';

const DashboardScreen = ({ navigation }) => {
    const [studentId, setStudentId] = useState('');
    const [studentName, setStudentName] = useState('');
    const [numPeople, setNumPeople] = useState('');
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={() => navigation.replace('SignIn')} style={styles.logoutButton}>
                    <Text style={styles.logoutButtonText}>Logout</Text>
                </TouchableOpacity>
            ),
        });
    }, [navigation]);

    const handleCheckAvailability = () => {
        if (!studentId.trim() || !studentName.trim() || !numPeople.trim() || !selectedRoom) {
            setError('All fields are required and a room must be selected.');
            return;
        }
        if (isNaN(numPeople) || parseInt(numPeople, 10) <= 0) {
            setError('Number of people must be a positive number.');
            return;
        }
        setError('');
        navigation.navigate('Booking', { studentId, studentName, numPeople: parseInt(numPeople, 10), selectedRoom });
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.contentContainer}>
                <Text style={styles.title}>Dashboard</Text>
                <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent, marginBottom: 24 }]} onPress={() => navigation.navigate('FitnessTracker')}>
                    <Text style={styles.buttonText}>Go to Fitness Tracker</Text>
                </TouchableOpacity>
                <Text style={styles.subtitle}>Book a study room</Text>
                <TextInput style={styles.input} placeholder="Student ID" placeholderTextColor={theme.lightText} value={studentId} onChangeText={setStudentId} />
                <TextInput style={styles.input} placeholder="Your Name" placeholderTextColor={theme.lightText} value={studentName} onChangeText={setStudentName} />
                <TextInput style={styles.input} placeholder="Number of People" placeholderTextColor={theme.lightText} value={numPeople} onChangeText={setNumPeople} keyboardType="number-pad" />
                <Text style={styles.label}>Select a Room:</Text>
                <View style={styles.roomSelectorContainer}>
                    {ROOM_NUMBERS.map((room) => (
                        <TouchableOpacity key={room} style={[styles.roomButton, selectedRoom === room && styles.roomButtonSelected]} onPress={() => setSelectedRoom(room)}>
                            <Text style={[styles.roomButtonText, selectedRoom === room && styles.roomButtonTextSelected]}>{room}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                {error ? <Text style={styles.errorText}>{error}</Text> : null}
                <TouchableOpacity style={styles.button} onPress={handleCheckAvailability}>
                    <Text style={styles.buttonText}>Check Availability</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  contentContainer: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: theme.lightText,
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: theme.card,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.border,
    fontSize: 16,
    color: theme.text,
    marginBottom: 12,
  },
  button: {
    backgroundColor: theme.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: theme.error,
    textAlign: 'center',
    marginBottom: 16,
  },
  logoutButton: {
    marginRight: 16,
    padding: 8,
  },
  logoutButtonText: {
    color: theme.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  label: {
    fontSize: 16,
    color: theme.text,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 12,
  },
  roomSelectorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  roomButton: {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    paddingVertical: 12,
    width: '30%',
    alignItems: 'center',
    marginBottom: 10,
  },
  roomButtonSelected: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  roomButtonText: {
    color: theme.text,
    fontWeight: '600',
  },
  roomButtonTextSelected: {
    color: '#FFFFFF',
  },
  card: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 20,
      width: '100%',
      marginBottom: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
  },
  cardTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
      paddingBottom: 8,
  },
  cardSuccess: {
      borderColor: theme.secondary,
      borderWidth: 2,
  },
  cardFailure: {
      borderColor: theme.error,
      borderWidth: 2,
  },
  detailText: {
      fontSize: 16,
      color: theme.lightText,
      lineHeight: 24,
      marginBottom: 4,
  },
  statusText: {
      fontSize: 18,
      color: theme.text,
      lineHeight: 26,
      textAlign: 'center',
  },
  logItem: {
    backgroundColor: theme.card,
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
  },
  logExercise: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.primary,
  },
  logDetails: {
    fontSize: 14,
    color: theme.lightText,
    marginTop: 4,
  },
  logTimestamp: {
    fontSize: 12,
    color: theme.lightText,
  },
});

export default DashboardScreen;