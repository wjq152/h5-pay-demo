import type { Address } from '@/types'

export const EMPTY_ADDRESS: Address = {
  name: '',
  phone: '',
  region: '',
  line: '',
}

export function cloneAddress(address: Address): Address {
  return {
    name: address.name,
    phone: address.phone,
    region: address.region ?? '',
    line: address.line,
  }
}

export function formatStreet(address: Address) {
  return [address.region, address.line]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' ')
}

export type AddressField = keyof Address
export type AddressErrors = Partial<Record<AddressField, string>>

export function validateAddress(address: Address): AddressErrors {
  const errors: AddressErrors = {}
  if (address.name.trim().length < 2) errors.name = '请填写收货人姓名'
  if (!/^1\d{10}$/.test(address.phone.trim())) errors.phone = '请填写 11 位手机号'
  if (!address.region.trim()) errors.region = '请填写所在地区'
  if (address.line.trim().length < 4) errors.line = '请填写详细门牌或楼栋'
  return errors
}

export function isAddressComplete(address: Address) {
  return Object.keys(validateAddress(address)).length === 0
}
