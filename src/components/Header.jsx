import { StyleSheet, Text, View } from 'react-native';

const Header = () => {
    const date = new Date().toLocaleDateString('en-US', {
        day: 'numeric',
        weekday: 'long',
        month: 'long',
        year: 'numeric'
    });
  return (
    <View>
      <Text style={ dateStyle.header }> {date} </Text>
    </View>
  )
}
const dateStyle = StyleSheet.create({
   header:{ color: '#f4511e',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'}
})
export default Header