import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function AboutScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>About</Text>
            <View style={styles.card}>
                <Text style={styles.text}>
                    The IT Student Portal is a simple mobile application created for
                    Information Technology students.
                </Text>

                <Text style={styles.text}>
                    Its purpose is to provide students with quick and organized access
                    to basic academic and personal information.
                </Text>

                <Text style={styles.text}>
                    Through the Home, About, Contact, and Profile screens, students can
                    easily view important details within one application.
                </Text>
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

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 20,
    },

    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 10,
    },

    text: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 15,
    },
});