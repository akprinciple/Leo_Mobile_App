import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
type ActivityProps = {
  activity: string;
  time: string;
};
const Activity = ({ activity, time }: ActivityProps) => {
  return (
   <View style={css.activityContainer}>
      <Ionicons name="checkmark-circle" size={48} color="#4CAF50" style={{padding: 8}} />
      <View style={css.activityDetails}>  
        <Text style={css.activityText}>{activity}</Text>
        <Text style={css.activityTime}>{time}</Text>
      </View>
    </View>
  )
}
const css = StyleSheet.create({
  activityContainer: {
    padding: 5,
    marginVertical: 5,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    elevation: 5,
    flexDirection: 'row',
    borderLeftWidth: 2,
    borderLeftColor: '#f4511e',
    borderRightWidth: 2,
    borderRightColor: '#f4511e',
  },
  activityText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  activityTime: {
    fontSize: 14,
    color: '#555',
    fontStyle: 'italic',
  },
  activityDetails: {
    padding: 10,
    justifyContent: 'center',
  },
});
export default Activity