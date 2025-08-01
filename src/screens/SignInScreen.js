import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { theme } from '../constants/theme';

const SignInScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = () => {
    if (username.trim() === 'admin' && password.trim() === 'admin') {
      setError('');
      setUsername('');
      setPassword('');
      navigation.replace('Dashboard');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.contentContainer}>
        <Text style={styles.title}>Room Booker</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Username" placeholderTextColor={theme.lightText} value={username} onChangeText={setUsername} autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Password" placeholderTextColor={theme.lightText} value={password} onChangeText={setPassword} secureTextEntry />
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default SignInScreen;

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
