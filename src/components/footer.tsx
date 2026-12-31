import { Link } from 'expo-router'
import { StyleSheet, View } from 'react-native'

const footer = () => {
  return (
    <View>
      {/* <Link href="/" style={css.link}>Home</Link>
      <Link href="/about" style={css.link}>About</Link> */}
      
    </View>
  )
}
const css = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#f4511e',
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
    link: {
    color: '#fff',
    fontWeight: 'bold',
    textDecorationLine: 'none',
  },
})
export default footer