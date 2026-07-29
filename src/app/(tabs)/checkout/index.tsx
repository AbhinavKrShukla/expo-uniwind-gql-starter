import { ScrollView, View, Modal, FlatList, Text, Pressable } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useCheckout } from "../../../hooks/useCheckout";
import { CheckoutAddress } from "../../../types/checkout";

import CheckoutHeader from "../../../components/checkout/CheckoutHeader";
import AddressCard from "../../../components/checkout/AddressCard";
import DeliveryInfo from "../../../components/checkout/DeliveryInfo";
import CheckoutProductList from "../../../components/checkout/CheckoutProductList";
import CouponSection from "../../../components/checkout/CouponSection";
import PaymentMethodSelector from "../../../components/checkout/PaymentMethodSelector";
import OrderNotes from "../../../components/checkout/OrderNotes";
import PriceSummary from "../../../components/checkout/PriceSummary";
import StickyCheckoutFooter from "../../../components/checkout/StickyCheckoutFooter";
import EmptyCheckout from "../../../components/checkout/EmptyCheckout";

export default function CheckoutScreen() {
  const {
    cartItemsArray,
    addresses,
    selectedAddress,
    selectAddress,
    isAddressesLoading,
    paymentMethods,
    selectedPayment,
    selectPayment,
    couponCode,
    setCouponCode,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    notes,
    setNotes,
    pricing,
    isPlacingOrder,
    canPlaceOrder,
    placeOrder,
  } = useCheckout();

  const [showAddressPicker, setShowAddressPicker] = useState(false);

  // Empty cart guard
  if (cartItemsArray.length === 0) {
    return <EmptyCheckout />;
  }

  const handlePlaceOrder = async () => {
    const confirmation = await placeOrder();
    if (confirmation) {
      // Use push so Back from success goes back to Checkout (user can go back if needed)
      router.push({
        pathname: "/checkout/success",
        params: {
          orderId: confirmation.orderId,
          estimatedDelivery: confirmation.estimatedDelivery,
          total: String(confirmation.total),
          paymentMethod: confirmation.paymentMethod,
        },
      } as any);
    }
  };

  return (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <CheckoutHeader itemCount={cartItemsArray.length} />

      {/* Scrollable body */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="pt-3 pb-6"
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. Delivery Address */}
        <AddressCard
          address={selectedAddress}
          isLoading={isAddressesLoading}
          onChangeAddress={() => setShowAddressPicker(true)}
          onAddAddress={() => router.push("/profile/addresses" as any)}
        />

        {/* 2. Delivery Info */}
        <DeliveryInfo
          subtotal={pricing.subtotal}
          deliveryCharge={pricing.deliveryCharge}
        />

        {/* 3. Products */}
        <CheckoutProductList items={cartItemsArray} />

        {/* 4. Coupon */}
        <CouponSection
          couponCode={couponCode}
          onChangeCouponCode={setCouponCode}
          appliedCoupon={appliedCoupon}
          couponError={couponError}
          onApply={applyCoupon}
          onRemove={removeCoupon}
        />

        {/* 5. Payment */}
        <PaymentMethodSelector
          methods={paymentMethods}
          selected={selectedPayment}
          onSelect={selectPayment}
        />

        {/* 6. Notes */}
        <OrderNotes value={notes} onChange={setNotes} />

        {/* 7. Price Summary */}
        <PriceSummary pricing={pricing} />

        {/* Trust row */}
        <View className="flex-row justify-center gap-6 mt-2 mb-2">
          {[
            { icon: "lock", label: "Secure Payment" },
            { icon: "verified-user", label: "100% Genuine" },
            { icon: "replay", label: "Easy Returns" },
          ].map(({ icon, label }) => (
            <View key={label} className="items-center gap-1">
              <MaterialIcons name={icon as any} size={18} color="#9CA3AF" />
              <Text className="text-[10px] text-gray-400 font-semibold">{label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <StickyCheckoutFooter
        grandTotal={pricing.grandTotal}
        itemCount={cartItemsArray.length}
        canPlaceOrder={canPlaceOrder}
        isPlacingOrder={isPlacingOrder}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Address Picker Modal */}
      <Modal
        visible={showAddressPicker}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAddressPicker(false)}
      >
        <Pressable
          className="flex-1 bg-black/40"
          onPress={() => setShowAddressPicker(false)}
        />
        <View className="bg-white rounded-t-3xl px-4 pt-4 pb-10">
          <View className="flex-row items-center mb-4">
            <Text className="flex-1 text-base font-extrabold text-gray-900">Select Address</Text>
            <Pressable onPress={() => setShowAddressPicker(false)}>
              <MaterialIcons name="close" size={22} color="#9CA3AF" />
            </Pressable>
          </View>
          <FlatList
            data={addresses}
            keyExtractor={(a) => String(a.id)}
            renderItem={({ item }) => (
              <AddressPickerRow
                address={item}
                isSelected={selectedAddress?.id === item.id}
                onSelect={() => {
                  selectAddress(item);
                  setShowAddressPicker(false);
                }}
              />
            )}
            ItemSeparatorComponent={() => <View className="h-px bg-gray-100" />}
            ListFooterComponent={
              <Pressable
                onPress={() => {
                  setShowAddressPicker(false);
                  router.push("/profile/addresses" as any);
                }}
                className="flex-row items-center justify-center py-4 gap-2 mt-2 active:bg-blue-50 rounded-xl"
              >
                <MaterialIcons name="add" size={18} color="#2563EB" />
                <Text className="text-sm font-bold text-blue-600">Add New Address</Text>
              </Pressable>
            }
          />
        </View>
      </Modal>
    </View>
  );
}

function AddressPickerRow({
  address,
  isSelected,
  onSelect,
}: {
  address: CheckoutAddress;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <Pressable
      onPress={onSelect}
      className={`flex-row items-start px-2 py-3 active:bg-slate-50 ${isSelected ? "bg-blue-50/40" : ""}`}
    >
      <View className={`h-5 w-5 rounded-full border-2 items-center justify-center mt-0.5 mr-3 ${isSelected ? "border-blue-600" : "border-gray-300"}`}>
        {isSelected && <View className="h-2.5 w-2.5 rounded-full bg-blue-600" />}
      </View>
      <View className="flex-1">
        <View className="flex-row items-center gap-2 mb-1">
          <Text className="text-xs font-extrabold uppercase text-blue-600">{address.label}</Text>
          {address.isDefault && <Text className="text-[10px] text-green-600 font-bold">Default</Text>}
        </View>
        <Text className="text-sm font-semibold text-gray-800">{address.fullName}</Text>
        <Text className="text-xs text-gray-500">{address.addressLine1}, {address.city} - {address.pinCode}</Text>
      </View>
    </Pressable>
  );
}
