import { Text, View } from 'react-native'
import Footer from '../../components/footer'
import css from '../../styles/global'
const about = () => {
  return (
    
    <View style={css.container}>
        <Text style={css.paragraph}>Olayiwola Akeem</Text>
        <Text>Software Engineer</Text>
        <Text>React Native Developer</Text>
        <Text>React Developer</Text>
        <Text>Node.js Developer</Text>
        <Text>JavaScript Developer</Text>
        <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis consequuntur libero corporis quia numquam dolor id reiciendis, animi soluta hic minus et molestias totam maiores, similique nemo. Dicta, minima eaque!</Text>
        <Footer />
    </View>

   
  )
}

export default about