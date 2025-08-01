import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, FlatList, StyleSheet } from 'react-native';
import { auth, db } from '../../firebase'; // Adjusted path
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, serverTimestamp } from 'firebase/firestore';
import { theme } from '../constants/theme';

const FitnessTrackerScreen = () => {
    const [userId, setUserId] = useState(null);
    const [exercise, setExercise] = useState('');
    const [sets, setSets] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [workoutLog, setWorkoutLog] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, user => {
            if (user) {
                setUserId(user.uid);
            } else {
                signInAnonymously(auth).catch(authError => {
                    setError("Failed to connect to the service.");
                    console.error("Anonymous Auth Error:", authError);
                });
            }
        });

        if (userId) {
            setLoading(true);
            const workoutsCollectionPath = `users/${userId}/workouts`;
            const q = query(collection(db, workoutsCollectionPath));
            const unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
                const logs = [];
                querySnapshot.forEach((doc) => logs.push({ id: doc.id, ...doc.data() }));
                logs.sort((a, b) => (b.timestamp?.toDate() || 0) - (a.timestamp?.toDate() || 0));
                setWorkoutLog(logs);
                setLoading(false);
            }, (err) => {
                console.error("Firestore Snapshot Error:", err);
                setError("Failed to load workout data.");
                setLoading(false);
            });
            return () => unsubscribeSnapshot();
        }
        return () => unsubscribeAuth();
    }, [userId]);

    const handleLogWorkout = async () => {
        if (!exercise.trim() || !sets.trim() || !reps.trim()) {
            setError('Please fill out Exercise, Sets, and Reps.');
            return;
        }
        if (!userId) {
            setError('Cannot save workout. User not authenticated.');
            return;
        }
        setError('');
        try {
            const workoutsCollectionPath = `users/${userId}/workouts`;
            await addDoc(collection(db, workoutsCollectionPath), {
                exerciseName: exercise,
                sets: parseInt(sets, 10),
                reps: parseInt(reps, 10),
                weight: weight ? parseFloat(weight) : null,
                timestamp: serverTimestamp(),
            });
            setExercise('');
            setSets('');
            setReps('');
            setWeight('');
        } catch (e) {
            console.error("Error adding document: ", e);
            setError("Could not log workout. Please try again.");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.contentContainer}>
                    <Text style={styles.title}>Fitness Tracker</Text>
                    <Text style={styles.subtitle}>Log your workout for today</Text>
                    {error ? <Text style={styles.errorText}>{error}</Text> : null}
                    <TextInput style={styles.input} placeholder="Exercise Name" value={exercise} onChangeText={setExercise} placeholderTextColor={theme.lightText} />
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <TextInput style={[styles.input, { width: '48%' }]} placeholder="Sets" value={sets} onChangeText={setSets} keyboardType="number-pad" placeholderTextColor={theme.lightText} />
                        <TextInput style={[styles.input, { width: '48%' }]} placeholder="Reps" value={reps} onChangeText={setReps} keyboardType="number-pad" placeholderTextColor={theme.lightText} />
                    </View>
                    <TextInput style={styles.input} placeholder="Weight (kg/lbs, optional)" value={weight} onChangeText={setWeight} keyboardType="numeric" placeholderTextColor={theme.lightText} />
                    <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent }]} onPress={handleLogWorkout}>
                        <Text style={styles.buttonText}>Log Workout</Text>
                    </TouchableOpacity>
                    <Text style={[styles.label, { marginTop: 32, textAlign: 'center' }]}>Workout History</Text>
                    {loading ? <Text style={{ textAlign: 'center', color: theme.lightText }}>Loading...</Text> : (
                        <FlatList
                            data={workoutLog}
                            keyExtractor={item => item.id}
                            renderItem={({ item }) => (
                                <View style={styles.logItem}>
                                    <View>
                                        <Text style={styles.logExercise}>{item.exerciseName}</Text>
                                        <Text style={styles.logDetails}>{item.sets} sets x {item.reps} reps{item.weight ? ` @ ${item.weight} kg/lbs` : ''}</Text>
                                    </View>
                                    <Text style={styles.logTimestamp}>{item.timestamp ? new Date(item.timestamp.seconds * 1000).toLocaleDateString() : 'Sending...'}</Text>
                                </View>
                            )}
                            ListEmptyComponent={<Text style={{ textAlign: 'center', color: theme.lightText, marginTop: 20 }}>No workouts logged yet.</Text>}
                        />
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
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

export default FitnessTrackerScreen;