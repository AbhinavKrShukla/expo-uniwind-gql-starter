export const GET_MY_ADDRESSES = /* GraphQL */ `
  query GetMyAddresses {
    myAddresses {
      addressLine1
      addressLine2
      city
      country
      fullName
      id
      isDefault
      label
      phone
      pinCode
      state
    }
  }
`;

export const GET_MY_ADDRESS = /* GraphQL */ `
  query GetMyAddress($id: Int!) {
    myAddress(id: $id) {
      message
      success
      address {
        addressLine1
        addressLine2
        city
        country
        fullName
        id
        isDefault
        label
        phone
        pinCode
        state
      }
    }
  }
`;
