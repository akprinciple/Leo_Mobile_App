import * as Device from 'expo-device'
import { Platform, StyleSheet, Text, View } from 'react-native'
import Header from '../../components/Header'
import Footer from '../../components/footer'
import css from '../../styles/global'
const index = () => {
  return (
    <View style={css.container}>
      <Text style={ styles.header }>Olayiwola</Text>
      <Header />
      <Text style={ css.paragraph }>Running on: {Platform.OS} API level {Platform.Version} </Text> 
      {/* {Platform.constants.Release} */}
      <Text style={ css.paragraph }>Device Name: {Device.deviceName}</Text>
      <Text style={ css.paragraph }>Device Brand: {Device.brand}</Text>
      <Text style={ css.paragraph }>Device Model: {Device.modelName}</Text>
      <Text style={ css.paragraph }>OS Version: {Device.osVersion}</Text>
      <Footer />
    </View>
  )
}
const styles = StyleSheet.create({
  paragraph:{
    fontSize: 18, 
    fontWeight: 'bold', 
    textAlign: 'center'
  },
  header :{
    fontSize: 40, 
    fontWeight: 'bold', 
    textAlign: 'center',
    textTransform: 'uppercase',
    marginTop: 80,
  }
})
export default index
