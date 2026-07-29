import { useQuery } from "@tanstack/react-query";
import { GET_MY_ADDRESS, GET_MY_ADDRESSES } from "../graphql/address";
import { Address, GQLMyAddressResponse, GQLMyAddressesResponse } from "../types/address";
import { graphqlRequest } from "../utils/graphql-client";

export function useAddresses() {
  const query = useQuery({
    queryKey: ["addresses"],
    queryFn: () => graphqlRequest<GQLMyAddressesResponse>(GET_MY_ADDRESSES),
  });

  const addresses: Address[] = query.data?.myAddresses || [];

  // Find default address, or fall back to first address if none marked as default
  const defaultAddress: Address | null =
    addresses.find((addr) => addr.isDefault) || (addresses.length > 0 ? addresses[0] : null);

  return {
    addresses,
    defaultAddress,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

export function useAddress(id?: number | string | null) {
  const numericId = typeof id === "string" ? parseInt(id, 10) : id;
  const isEnabled = numericId !== null && numericId !== undefined && !isNaN(numericId);

  const query = useQuery({
    queryKey: ["address", numericId],
    queryFn: () => graphqlRequest<GQLMyAddressResponse>(GET_MY_ADDRESS, { id: numericId }),
    enabled: isEnabled,
  });

  const address = query.data?.myAddress?.address || null;
  const message = query.data?.myAddress?.message;
  const success = query.data?.myAddress?.success;

  return {
    address,
    message,
    success,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
