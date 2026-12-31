import { User } from '@/storage/users';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Share, TouchableOpacity } from 'react-native';

type ShareProps = {
    user: User;
};

const ShareButton = ({ user }: ShareProps) => {
    const handleShare = async () => {
        try {
            const shareData = {
                title: 'User Information',
                message: `Name: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone}`,
            };
            await Share.share(shareData);
        } catch (error) {
            console.error('Error sharing user information:', error);
        }
    };

    return (
            <TouchableOpacity onPress={handleShare}>
                <Ionicons name="share-social" size={24} color="blue" />
            </TouchableOpacity>
    )
}

export default ShareButton