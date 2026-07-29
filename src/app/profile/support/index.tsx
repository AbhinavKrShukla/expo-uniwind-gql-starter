import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";

const FAQS = [
  { q: "How do I track my order?", a: "Go to My Orders → tap any order → Track Order." },
  { q: "What is the return policy?", a: "We accept returns within 7 days of delivery for most products." },
  { q: "How do I apply a coupon?", a: "Add items to cart → proceed to checkout → enter coupon code." },
  { q: "Can I change my delivery address?", a: "You can change the address before the order is packed." },
];

export default function Support() {
  return (
    <View className="flex-1 bg-slate-50">
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Help & Support</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4" contentContainerClassName="pb-10">
        {/* Contact Options */}
        <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Contact Us</Text>
        {[
          { icon: "email",    label: "Email Support",   sub: "support@picksy.in",     onPress: () => Linking.openURL("mailto:support@picksy.in") },
          { icon: "phone",    label: "Call Support",    sub: "+91 1800-XXX-XXXX",      onPress: () => Linking.openURL("tel:+911800XXXXXX") },
          { icon: "chat",     label: "Live Chat",       sub: "Available 9am – 9pm",    onPress: () => {} },
        ].map((item) => (
          <Pressable
            key={item.label}
            onPress={item.onPress}
            className="flex-row items-center bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-3 gap-3 active:bg-slate-50"
          >
            <View className="h-10 w-10 rounded-xl bg-blue-50 items-center justify-center">
              <MaterialIcons name={item.icon as any} size={20} color="#2563EB" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-gray-800">{item.label}</Text>
              <Text className="text-xs text-gray-400 mt-0.5">{item.sub}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color="#CBD5E1" />
          </Pressable>
        ))}

        {/* FAQs */}
        <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3 mt-4">FAQs</Text>
        {FAQS.map((faq, i) => (
          <View key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-3">
            <Text className="text-sm font-bold text-gray-800">{faq.q}</Text>
            <Text className="text-xs text-gray-500 mt-2 leading-5">{faq.a}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
