import { Text, StyleSheet, TouchableOpacity } from 'react-native'

export default function MatchCard({ match, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Text style={styles.matchTitle}>
                {match.strHomeTeam} {match.intHomeScore} - {match.intAwayScore} {match.strAwayTeam}
            </Text>

            <Text style={styles.matchText}>{match.dateEvent}</Text>
            <Text style={styles.matchText}>{match.strVenue}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    matchTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#1E293B',
    },
    matchText: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 2,
    },
})