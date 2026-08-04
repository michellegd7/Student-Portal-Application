import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>
            michellegutierrez.dungog@my.smciligan.edu.ph
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>
            0952-569-4684
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Address:</Text>
          <Text style={styles.value}>
            Brgy. Villa Verde, Iligan City
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a5d2e8',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
  },

  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  label: {
    width: 80,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e5b7d',
  },

  value: {
    flex: 1,
    fontSize: 16,
  },
});