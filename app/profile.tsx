import {
    Image,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Image
                source={require('../assets/images/myself.jpg')}
                style={styles.profileImage}
            />

            <Text style={styles.name}>
                Michelle Gutierrez Dungog
            </Text>

            <Text style={styles.course}>
                BS Information Technology
            </Text>

            <View style={styles.card}>
                <View style={styles.row}>
                <Text style={styles.label}>Student ID:</Text>
                <Text style={styles.value}>C23-0112</Text>
                </View>

                <View style={styles.row}>
                <Text style={styles.label}>Year Level:</Text>
                <Text style={styles.value}>4th Year</Text>
                </View>

                <View style={styles.row}>
                <Text style={styles.label}>Section:</Text>
                <Text style={styles.value}>BSIT-4</Text>
                </View>

                <View style={styles.row}>
                <Text style={styles.label}>Status:</Text>
                <Text style={styles.value}>Enrolled</Text>
                </View>
            </View>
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

    profileCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#2e5b7d',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },

    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#1565c0',
        marginBottom: 20,
    },

    initial: {
        color: '#ffffff',
        fontSize: 42,
        fontWeight: 'bold',
    },

    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f3d5e',
        textAlign: 'center',
    },

    course: {
        fontSize: 16,
        marginTop: 5,
        marginBottom: 25,
    },

    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 10,
    },

    row: {
        flexDirection: 'row',
        marginBottom: 15,
    },

    label: {
        width: 110,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2e5b7d',
    },

    value: {
        flex: 1,
        fontSize: 16,
    },
});