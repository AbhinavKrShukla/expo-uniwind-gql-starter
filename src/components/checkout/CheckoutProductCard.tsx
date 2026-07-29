import { View, Text, Image, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { CartItem, useCart } from "../../context/CartContext";

interface CheckoutProductCardProps {
  item: CartItem;
}

export default function CheckoutProductCard({ item }: CheckoutProductCardProps) {
  const { updateQuantity, isUpdating } = useCart();

  const handleIncrease = () =>
    updateQuantity(item.uid, item.quantity + 1, {
      price: item.price,
      title: item.title,
      image: item.image,
      stock: item.stock,
    });

  const handleDecrease = () =>
    updateQuantity(item.uid, item.quantity - 1, {
      price: item.price,
      title: item.title,
      image: item.image,
      stock: item.stock,
    });

  return (
    <View className="flex-row items-start py-3 border-b border-gray-50 last:border-0">
      {/* Product Image */}
      <View className="h-16 w-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
        {item.image ? (
          <Image source={{ uri: item.image }} className="h-full w-full" resizeMode="cover" />
        ) : (
          <View className="h-full w-full items-center justify-center">
            <MaterialIcons name="shopping-bag" size={24} color="#9CA3AF" />
          </View>
        )}
      </View>

      {/* Info */}
      <View className="flex-1 ml-3">
        <Text className="text-sm font-semibold text-gray-800 leading-5" numberOfLines={2}>
          {item.title}
        </Text>
        <Text className="text-sm font-black text-gray-900 mt-1">
          ₹{(item.price * item.quantity).toLocaleString()}
        </Text>
        {item.quantity > 1 && (
          <Text className="text-[10px] text-gray-400">₹{item.price} × {item.quantity}</Text>
        )}
      </View>

      {/* Qty Stepper */}
      <View className="flex-row items-center gap-0 border border-gray-200 rounded-xl overflow-hidden ml-2">
        <Pressable
          onPress={handleDecrease}
          disabled={isUpdating}
          className="w-8 h-8 items-center justify-center bg-white active:bg-slate-50"
        >
          <MaterialIcons name={item.quantity === 1 ? "delete-outline" : "remove"} size={16} color="#374151" />
        </Pressable>
        <View className="w-8 h-8 items-center justify-center bg-blue-50">
          <Text className="text-xs font-black text-blue-600">{item.quantity}</Text>
        </View>
        <Pressable
          onPress={handleIncrease}
          disabled={isUpdating || item.quantity >= item.stock}
          className="w-8 h-8 items-center justify-center bg-white active:bg-slate-50"
        >
          <MaterialIcons name="add" size={16} color="#374151" />
        </Pressable>
      </View>
    </View>
  );
}
