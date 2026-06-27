import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, FlatList, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import MatchCard from '../components/MatchCard';

export default function SearchScreen() {
    const [matches, setMatches] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchText, setSearchText] = useState('')

    const getMatches = async () => {
        try {
            const response = await fetch('https://www.thesportsdb.com/api/v1/json/3/eventsseason.php?id=4429&s=2022')
            const data = await response.json()

            setMatches(data.events)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }



    const goToDetails = (id) => {
        router.push({
            pathname: '/DetailScreen',
            params: {
                id: id,
            },
        })
    }

    useEffect(() => {
        getMatches()
    }, [])

    const filteredMatches = matches.filter((match) => {
        return (
            match.strHomeTeam.toLowerCase().includes(searchText.toLowerCase()) ||
            match.strAwayTeam.toLowerCase().includes(searchText.toLowerCase())
        )
    })

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Search by Team</Text>

            <TextInput
                style={styles.input}
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Enter team name"
            />

            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                <Text style={styles.buttonText}>Go back</Text>
            </TouchableOpacity>

            {loading ? (
                <ActivityIndicator size="large" />
            ) : (
                <FlatList
                    data={filteredMatches}
                    keyExtractor={(item) => item.idEvent}
                    renderItem={({ item }) => (
                        <MatchCard match={item} onPress={() => goToDetails(item.idEvent)} />
                    )}
                />
            )}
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
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1E293B',
        marginTop: 40,
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#CBD5E1',
        fontSize: 16,
        marginBottom: 12,
        color: '#111827',
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
})