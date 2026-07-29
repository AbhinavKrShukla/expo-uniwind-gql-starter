import { router } from "expo-router";
import { Alert, ScrollView, View } from "react-native";

// Components
import MenuSection from "../../../components/profile/MenuSection";
import ProfileHeader from "../../../components/profile/ProfileHeader";
import QuickActionGrid from "../../../components/profile/QuickActionGrid";

// Mock Data & Types
import { MOCK_USER } from "../../../types/profile";

export default function ProfileScreen() {
  const handleEditProfile = () => {
    router.push("/profile/edit-profile");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => router.replace("/login"),
      },
    ]);
  };

  const quickActions = [
    {
      icon: "shopping-bag",
      label: "My Orders",
      badge: MOCK_USER.stats?.orders,
      onPress: () => router.push("/profile/orders"),
    },
    {
      icon: "favorite",
      label: "Wishlist",
      badge: MOCK_USER.stats?.wishlist,
      onPress: () => router.push("/profile/wishlist"),
    },
    {
      icon: "location-on",
      label: "Addresses",
      onPress: () => router.push("/profile/addresses"),
    },
    {
      icon: "notifications",
      label: "Notifications",
      onPress: () => router.push("/profile/notifications"),
    },
    {
      icon: "local-offer",
      label: "Coupons",
      badge: MOCK_USER.stats?.coupons,
      onPress: () => router.push("/profile/coupons"),
    },
    {
      icon: "help",
      label: "Support",
      onPress: () => router.push("/profile/support"),
    },
  ];

  const accountItems = [
    {
      icon: "person",
      label: "Edit Profile",
      subtitle: "Name, Email, Phone Number",
      onPress: () => router.push("/profile/edit-profile"),
    },
    {
      icon: "location-on",
      label: "Saved Addresses",
      subtitle: "Manage shipping addresses",
      onPress: () => router.push("/profile/addresses"),
    },
    {
      icon: "credit-card",
      label: "Payment Methods",
      subtitle: "Saved cards & UPI accounts",
      onPress: () => router.push("/profile/payments"),
    },
    {
      icon: "notifications",
      label: "Notification Settings",
      subtitle: "Order updates & promotional alerts",
      onPress: () => router.push("/profile/notifications"),
    },
  ];

  const activityItems = [
    {
      icon: "shopping-bag",
      label: "Order History",
      subtitle: "Track, return, or reorder items",
      badge: `${MOCK_USER.stats?.orders ?? 0}`,
      badgeColor: "#F05A2B",
      onPress: () => router.push("/profile/orders"),
    },
    {
      icon: "favorite",
      label: "My Wishlist",
      subtitle: "Items saved for later",
      badge: `${MOCK_USER.stats?.wishlist ?? 0}`,
      badgeColor: "#EF4444",
      onPress: () => router.push("/profile/wishlist"),
    },
    {
      icon: "confirmation-number",
      label: "My Coupons",
      subtitle: "Discounts & promotional vouchers",
      badge: `${MOCK_USER.stats?.coupons ?? 0}`,
      badgeColor: "#10B981",
      onPress: () => router.push("/profile/coupons"),
    },
  ];

  const supportItems = [
    {
      icon: "headset-mic",
      label: "Help & Support",
      subtitle: "24/7 customer service & FAQ",
      onPress: () => router.push("/profile/support"),
    },
    {
      icon: "settings",
      label: "App Settings",
      subtitle: "Language, theme & preferences",
      onPress: () => router.push("/profile/settings"),
    },
    {
      icon: "logout",
      label: "Log Out",
      subtitle: "Sign out of your account",
      danger: true,
      onPress: handleLogout,
    },
  ];

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <ProfileHeader user={MOCK_USER} onEditPress={handleEditProfile} />

      <QuickActionGrid actions={quickActions} />

      <MenuSection
        title="Account"
        titleIcon="person"
        items={accountItems}
      />

      <MenuSection
        title="Orders & Activity"
        titleIcon="shopping-bag"
        items={activityItems}
      />

      <MenuSection
        title="Preferences & Support"
        titleIcon="settings"
        items={supportItems}
      />

      <View className="h-10" />
    </ScrollView>
  );
}
