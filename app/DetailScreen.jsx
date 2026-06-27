import { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Image, Linking } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'

export default function DetailScreen() {
    const { id } = useLocalSearchParams()

    const [match, setMatch] = useState(null)
    const [loading, setLoading] = useState(true)

    const getMatchDetails = async () => {
        try {
            const response = await fetch(`https://www.thesportsdb.com/api/v1/json/3/lookupevent.php?id=${id}`)
            const data = await response.json()

            setMatch(data.events[0])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getMatchDetails()
    }, [])

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Match Details</Text>

            {match.strThumb ? (
                <Image source={{ uri: match.strThumb }} style={styles.image} />
            ) : null}

            <View style={styles.card}>
                <Text style={styles.matchTitle}>{match.strEvent}</Text>

                <Text style={styles.text}>
                    Score: {match.strHomeTeam} {match.intHomeScore} - {match.intAwayScore} {match.strAwayTeam}
                </Text>

                <Text style={styles.text}>Date: {match.dateEvent}</Text>
                <Text style={styles.text}>Venue: {match.strVenue}</Text>
                <Text style={styles.text}>Status: {match.strStatus}</Text>
                <Text style={styles.text}>League: {match.strLeague}</Text>
                <Text style={styles.text}>Season: {match.strSeason}</Text>
            </View>

            {match.strVideo ? (
                <View style={styles.videoSection}>
                    <Text style={styles.videoTitle}>YouTube Highlights</Text>

                    <TouchableOpacity onPress={() => Linking.openURL(match.strVideo)}>
                        <Text style={styles.videoLink}>Open highlights video</Text>
                    </TouchableOpacity>
                </View>
            ) : null}

            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                <Text style={styles.buttonText}>Go back</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: '#F8FAFC',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1E293B',
        marginTop: 40,
        marginBottom: 20,
        textAlign: 'center',
    },
    image: {
        width: '100%',
        height: 180,
        borderRadius: 16,
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    matchTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 14,
        textAlign: 'center',
        color: '#1E293B',
    },
    text: {
        fontSize: 16,
        marginBottom: 8,
        color: '#334155',
    },
    videoSection: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#CBD5E1',
        marginTop: 16,
    },
    videoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#1E293B',
    },
    videoLink: {
        fontSize: 16,
        color: '#2563EB',
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 16,
        borderRadius: 12,
        marginTop: 24,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
})