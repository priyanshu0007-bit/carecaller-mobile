import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import axios from "axios";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  const [calls, setCalls] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const API_URL = "http://192.168.0.107:5000";

  const login = async () => {
    try {
      setMessage("Logging in...");

      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);

      setUser(res.data.user);
      setMessage("");
    } catch (error) {
      console.log(error);

      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Login Failed"
      );
    }
  };

  const loadHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${API_URL}/api/call/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCalls(res.data);
      setShowHistory(true);
    } catch (error) {
      console.log(error);
      setMessage("Failed to load call history");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");

    setUser(null);
    setEmail("");
    setPassword("");
    setCalls([]);
    setShowHistory(false);
    setMessage("");
  };

  if (user) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>CareCaller</Text>

        <View style={styles.card}>
          <Text style={styles.welcome}>
            Welcome, {user.name}
          </Text>

          <Text style={styles.email}>
            {user.email}
          </Text>

          <Text style={styles.creditText}>
            Credits Remaining: {user.credits}
          </Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>
            Start Call
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={loadHistory}
        >
          <Text style={styles.buttonText}>
            View Call History
          </Text>
        </TouchableOpacity>

        {showHistory && (
          <View style={styles.card}>
            <Text style={styles.historyTitle}>
              Call History
            </Text>

            {calls.length === 0 ? (
              <Text>No call records found</Text>
            ) : (
              calls.map((call) => (
                <View
                  key={call._id}
                  style={styles.historyItem}
                >
                  <Text>
                    Duration: {call.duration} sec
                  </Text>

                  <Text>
                    Credits Used: {call.creditsUsed}
                  </Text>

                  <Text>
                    Date:{" "}
                    {new Date(
                      call.createdAt
                    ).toLocaleString()}
                  </Text>
                </View>
              ))
            )}
          </View>
        )}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
        >
          <Text style={styles.buttonText}>
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        CareCaller Login
      </Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >
        <Text style={styles.buttonText}>
          LOGIN
        </Text>
      </TouchableOpacity>

      {message ? (
        <Text style={styles.message}>
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f7fb",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  welcome: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },

  email: {
    color: "#666",
    marginBottom: 15,
  },

  creditText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },

  logoutButton: {
    backgroundColor: "#dc2626",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  historyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  historyItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },

  message: {
    marginTop: 20,
    textAlign: "center",
    color: "red",
    fontSize: 16,
  },
});