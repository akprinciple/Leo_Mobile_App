import ShareButton from '@/components/ShareButton';
import ClipBoardBtn from '@/components/ClipBoardBtn';
import { deleteUser, getUser, saveUser, User } from '@/storage/users';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import css from '../../styles/global';
const users = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [Counter, setCounter] = useState(1)
    const handleSubmit = async () => {
         if (!name || !email || !phone) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
       await saveUser({ name, email, phone });
       await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
       setName('');
       setEmail('');
       setPhone('');

       Alert.alert('Success', 'User added successfully');
       setCounter(Counter + 1); // Increment the counter to trigger useEffect
      //  router.push('/(tabs)/analysis');

      //   console.log('Name:', name,'Email:', email, 'Phone:', phone);
    };
    const handleDelete = async (userId: string) => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to delete this user?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteUser(userId);
                       await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); 
                        // Alert.alert('Success', 'User deleted successfully');
                        setCounter(Counter + 1); // Increment the counter to trigger useEffect
                    },
                },
            ],
            { cancelable: true }
        );
 
        // await deleteUser(userId);
    }
    const [Users, setUsers] = useState<User[]>([])
    useEffect(() => {
        const fetchUsers = async () => {
            const users = await getUser();
            setUsers(users);
        };
        fetchUsers();
    }, [Counter]);
  return (
    <ScrollView>
      <Text style={[css.paragraph, styles.header]}>Add User</Text>
        <TextInput style={styles.input} placeholder='Enter Name' value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder='Enter Email' value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder='Enter Phone' value={phone} onChangeText={setPhone} keyboardType='numeric' />
        <TouchableOpacity style={[styles.button, {margin: 10}]} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>

         <Text style={[css.paragraph, styles.header]}>Users List</Text>
         {Users.length === 0 ? (
            <Text style={styles.noUsers}>No users found.</Text>
         ) : (
            <View>
                {Users.map((user) => (
                    <Text key={user.id} style={styles.userItem}>
                   <View style={{width: '75%'}}>
                        <Text>
                            {user.name} - {user.email} - {user.phone} 
                        </Text>
                    </View>
                    <ShareButton user={user} />
                    <ClipBoardBtn user={user} />
                        <TouchableOpacity onLongPress={()=>handleDelete(user.id)}>
                            <Text style={styles.deleteButton}>
                                <Ionicons name="trash" size={20} color="red" />
                            </Text>
                        </TouchableOpacity>
                    </Text>
                ))}
            </View>
         )}
    </ScrollView>
  )
}
 const styles = StyleSheet.create({
 header:{
    fontSize: 25,
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 20,
 },
 input:{
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    margin: 10,
    borderRadius: 5,
 },
 button:{
    backgroundColor: '#f4511e',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
 },
    buttonText:{
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
 },
      userItem:{
      fontSize: 16,
      padding: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      },
      noUsers:{
        fontSize: 16,
         textAlign: 'center',
         marginTop: 20,
      },
      deleteButton:{
        color: 'red',
        fontWeight: 'bold',
   
        
      },
})
export default users