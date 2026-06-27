import { useState, useEffect } from 'react';
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import MatchCard from '../components/MatchCard';

export default function Index() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  const getMatches = async () => {
    try {
      const response = await fetch('https://www.thesportsdb.com/api/v1/json/3/eventsseason.php?id=4429&s=2022')
      const data = await response.json()

      console.log(data.events.length)
      setMatches(data.events)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const goToSearch = () => {
    router.push({
      pathname: '/search',
    })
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

  return (
    <View style={styles.container}>
      <Text style={styles.title}>World Cup 2022 Statistics</Text>

      <TouchableOpacity style={styles.button} onPress={goToSearch}>
        <Text style={styles.buttonText}>Search Matches</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={matches}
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
    marginTop: 40,
    marginBottom: 20,
    textAlign: 'center',
    color: '#1E293B',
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