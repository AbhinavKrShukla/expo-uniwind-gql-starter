export interface Address {
  id: number | string;
  fullName: string;
  phone: string;
  label: string;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  isDefault: boolean;
}

export interface GQLMyAddressesResponse {
  myAddresses: Address[];
}

export interface GQLMyAddressResponse {
  myAddress: {
    message: string;
    success: boolean;
    address: Address | null;
  };
}
