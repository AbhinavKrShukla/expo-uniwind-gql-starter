import { View, Text, Image, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { UserProfile } from "../../types/profile";

interface ProfileHeaderProps {
  user: UserProfile;
  onEditPress: () => void;
}

export default function ProfileHeader({ user, onEditPress }: ProfileHeaderProps) {
  return (
    <View className="items-center pt-10 pb-6 px-6">
      {/* Avatar with orange ring */}
      <View className="relative mb-4">
        <View
          className="h-24 w-24 rounded-full overflow-hidden items-center justify-center"
          style={{ borderWidth: 3, borderColor: "#F05A2B" }}
        >
          <View className="h-full w-full rounded-full overflow-hidden bg-orange-100 items-center justify-center">
            {user.avatarUrl ? (
              <Image source={{ uri: user.avatarUrl }} className="h-full w-full" resizeMode="cover" />
            ) : (
              <Text className="text-4xl font-black" style={{ color: "#F05A2B" }}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            )}
          </View>
        </View>

        {/* Edit icon overlay */}
        <Pressable
          onPress={onEditPress}
          className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-white items-center justify-center"
          style={{ borderWidth: 2, borderColor: "#F05A2B", elevation: 2 }}
        >
          <MaterialIcons name="edit" size={14} color="#F05A2B" />
        </Pressable>
      </View>

      {/* Name */}
      <Text className="text-xl font-extrabold tracking-tight" style={{ color: "#2D2D2D" }}>
        {user.name}
      </Text>

      {/* Email */}
      <Text className="text-xs mt-0.5" style={{ color: "#888888" }}>
        {user.email}
      </Text>

      {/* Premium Badge */}
      <View
        className="flex-row items-center gap-1 mt-2 rounded-full px-3 py-1"
        style={{ backgroundColor: "#FFF3E0" }}
      >
        <MaterialIcons name="star" size={12} color="#F05A2B" />
        <Text className="text-[11px] font-bold" style={{ color: "#F05A2B" }}>
          Premium Member
        </Text>
      </View>

      {/* Stats Row */}
      {user.stats && (
        <View className="flex-row items-center justify-center mt-6 gap-10">
          <View className="items-center">
            <Text className="text-lg font-black" style={{ color: "#2D2D2D" }}>
              {user.stats.orders}
            </Text>
            <Text className="text-[11px] font-medium" style={{ color: "#888888" }}>
              Orders
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-black" style={{ color: "#2D2D2D" }}>
              {user.stats.wishlist}
            </Text>
            <Text className="text-[11px] font-medium" style={{ color: "#888888" }}>
              Wishlist
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-black" style={{ color: "#2D2D2D" }}>
              {user.stats.reviews ?? 0}
            </Text>
            <Text className="text-[11px] font-medium" style={{ color: "#888888" }}>
              Reviews
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
