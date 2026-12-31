import AsyncStorage from '@react-native-async-storage/async-storage';
export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export const getUser = async () => {
    try {
        const data = await AsyncStorage.getItem('user');
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

export const saveUser = async (user: Omit<User, 'id'>) => {
    try {
        const existingUsers = await getUser();
        const newUser: User = {...user, id: Date.now().toString() };
        const updatedUsers: User[] = [...existingUsers, newUser];
        const jsonValue = JSON.stringify(updatedUsers);
        await AsyncStorage.setItem('user', jsonValue);
    } catch (error) {
        console.error('Error saving user:', error);
    }
}
export const deleteUser = async (userId: string) => {
    try {
        const existingUsers = await getUser();
        const updatedUsers = existingUsers.filter((user: User) => user.id !== userId);
        const jsonValue = JSON.stringify(updatedUsers);
        await AsyncStorage.setItem('user', jsonValue);
    } catch (error) {
        console.error('Error deleting user:', error);
    }
}