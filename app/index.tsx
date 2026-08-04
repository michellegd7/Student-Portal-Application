import { router } from 'expo-router';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function HomeScreen() {
     return (
        <View style={styles.container}>
            <Text style={styles.title}>Student Portal</Text>

            <Text style={styles.subtitle}>
                Welcome to the Student Portal Application
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/about')}
            >
                <Text style={styles.buttonText}>About</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/contact')}
            >
                <Text style={styles.buttonText}>Contact</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/profile')}
            >
                <Text style={styles.buttonText}>Profile</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#a5d2e8',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 30,
    },

    button: {
        width: '80%',
        backgroundColor: '#4f5757',
        padding: 15,
        marginBottom: 15,
        borderRadius: 8,
        alignItems: 'center',
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});