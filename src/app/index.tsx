
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    if (!username || !password) {
      setMessage('Please enter username and password');
    } else {
      setMessage('Welcome, ' + username + '!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.box}>

            <Text style={styles.logo}>LOGIN</Text>

            

            <Text style={styles.label}>Username</Text>

            <TextInput
              style={styles.input}
              placeholder="zuhuur"
              placeholderTextColor="#999"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>

            <TextInput
              style={styles.input}
              placeholder="123445"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Pressable
              style={styles.button}
              onPress={handleLogin}
            >
              <Text style={styles.buttonText}>LOGIN</Text>
            </Pressable>

            {message !== '' && (
              <Text style={styles.message}>{message}</Text>
            )}

           

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#aea7be',
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  box: {
    width: '50%',
    maxWidth: 320,
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },

  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#201977',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 17,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 13,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#dcd2e7',
  },

  button: {
    backgroundColor: '#131a73',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  message: {
    textAlign: 'center',
    color: '#aa4a17',
    marginTop: 15,
  },

  footer: {
    textAlign: 'center',
    color: '#888',
    marginTop: 25,
    fontSize: 13,
  },
});
































 