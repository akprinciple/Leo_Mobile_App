import {View, Text, TouchableOpacity} from 'react-native'
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import Ionicons from '@expo/vector-icons/Ionicons';
import { User } from '@/storage/users';

type ClipBoardBtnProps = {
    user: User;
};
const ClipBoardBtn = ({ user }: ClipBoardBtnProps) => {
    const handleCopyToClipboard = async () => {
        try {
            const userInfo = `Name: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone}`;
            await Clipboard.setStringAsync(userInfo);
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            alert('User information copied to clipboard!');
        } catch (error) {
            console.error('Error copying to clipboard:', error);
        }
    };
  return (
    <TouchableOpacity onPress={handleCopyToClipboard}>
        <Ionicons name="copy" size={24} color="green" />
    </TouchableOpacity>
  )
}

export default ClipBoardBtn