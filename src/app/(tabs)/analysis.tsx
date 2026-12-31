import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Activity from '../../components/Activity';
import css from '../../styles/global';
const analysis = () => {
  return (
    <ScrollView style={css.container}>
      
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, width: '100%', padding: 8, marginTop: 16 }}>
        <View style={styles.eachCard}>
            <Ionicons name="people" size={24} color="#f4511e" style={{textAlign: 'center'}} />
            <Text style={css.paragraph}>Users(10)</Text>
        </View>
        <View style={styles.eachCard}>
            <Ionicons name="analytics" size={24} color="#f4511e" style={{textAlign: 'center'}} />
            <Text style={css.paragraph}>Analytics(56)</Text>
        </View>
         <View style={styles.eachCard}>
            <Ionicons name="document-text" size={24} color="#f4511e" style={{textAlign: 'center'}} />
            <Text style={css.paragraph}>Reports(23)</Text>
        </View>
        <View style={styles.eachCard}>
            <Ionicons name="settings" size={24} color="#f4511e" style={{textAlign: 'center'}} />
            <Text style={css.paragraph}>Settings(8)</Text>
        </View>
      </View>
      <View style={{marginTop: 16, padding: 8}}>    
            <Text style={css.paragraph}>Recent Activities</Text>

            <Activity activity="User John Doe logged in" time="2023-08-01 10:30 AM" />
            <Activity activity="User Jane Smith updated profile" time="2023-08-01 11:15 AM" />
            <Activity activity="User Mike Johnson logged out" time="2023-08-01 12:00 PM" />
            <Activity activity="User Sarah Wilson created a project" time="2023-08-01 13:45 PM" />
            <Activity activity="User Akeem submitted a report" time="2023-08-01 13:45 PM" />
            <Activity activity="User Akeem logged in" time="2023-08-01 13:45 PM" />

      </View>
    </ScrollView>
  )
}
    const styles = StyleSheet.create({
        eachCard: {
            width: '48%', 
            backgroundColor: '#fff',  
            borderLeftWidth: 2, 
            borderLeftColor: '#f4511e', 
            borderRadius: 6, 
            padding: 8, 
            shadowColor: '#000', 
            shadowOffset: { width: 0, height: 2 }, 
            shadowOpacity: 0.9, 
            shadowRadius: 3.84, 
            elevation: 3
        }
    })
export default analysis