import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import { theme, ROOM_DATABASE } from '../constants/theme';

const BookingScreen = ({ route }) => {
    const { studentId, studentName, numPeople, selectedRoom } = route.params;
    const roomInfo = ROOM_DATABASE.find((room) => room.roomNumber === selectedRoom);
    let statusMessage = '';
    let isAvailable = false;

    if (roomInfo) {
        if (roomInfo.available && roomInfo.capacity >= numPeople) {
            statusMessage = `Booking Confirmed! Room ${selectedRoom} is available.`;
            isAvailable = true;
        } else if (!roomInfo.available) {
            statusMessage = `Sorry, Room ${selectedRoom} is not currently available.`;
        } else {
            statusMessage = `Sorry, Room ${selectedRoom}'s capacity is ${roomInfo.capacity}.`;
        }
    } else {
        statusMessage = 'An error occurred. The selected room could not be found.';
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.contentContainer}>
                <Text style={styles.title}>Booking Details</Text>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Booking Summary</Text>
                    <Text style={styles.detailText}><Text style={{ fontWeight: 'bold' }}>Student Name:</Text> {studentName}</Text>
                    <Text style={styles.detailText}><Text style={{ fontWeight: 'bold' }}>Student ID:</Text> {studentId}</Text>
                    <Text style={styles.detailText}><Text style={{ fontWeight: 'bold' }}>Room:</Text> {selectedRoom}</Text>
                    <Text style={styles.detailText}><Text style={{ fontWeight: 'bold' }}>Guests:</Text> {numPeople}</Text>
                </View>
                <View style={[styles.card, isAvailable ? styles.cardSuccess : styles.cardFailure]}>
                    <Text style={styles.cardTitle}>Booking Status</Text>
                    <Text style={styles.statusText}>{statusMessage}</Text>
                </View>
            </View>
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

export default BookingScreen;