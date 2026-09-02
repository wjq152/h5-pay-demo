<script setup lang="ts">
import type { Address } from '@/types'
import type { AddressErrors } from '@/utils/address'

const address = defineModel<Address>({ required: true })

defineProps<{
  errors: AddressErrors
}>()
</script>

<template>
  <div class="form">
    <label class="field" for="addr-name">
      <span class="label">收货人</span>
      <input
        id="addr-name"
        v-model.trim="address.name"
        class="input"
        :class="{ invalid: errors.name }"
        type="text"
        name="name"
        autocomplete="name"
        placeholder="姓名"
        maxlength="20"
      />
      <span v-if="errors.name" class="error" role="alert">{{ errors.name }}</span>
    </label>

    <label class="field" for="addr-phone">
      <span class="label">手机号</span>
      <input
        id="addr-phone"
        v-model.trim="address.phone"
        class="input"
        :class="{ invalid: errors.phone }"
        type="tel"
        inputmode="numeric"
        name="tel"
        autocomplete="tel"
        placeholder="11 位手机号"
        maxlength="11"
      />
      <span v-if="errors.phone" class="error" role="alert">{{ errors.phone }}</span>
    </label>

    <label class="field" for="addr-region">
      <span class="label">所在地区</span>
      <input
        id="addr-region"
        v-model.trim="address.region"
        class="input"
        :class="{ invalid: errors.region }"
        type="text"
        name="address-level1"
        autocomplete="address-level1"
        placeholder="省 / 市 / 区"
        maxlength="40"
      />
      <span v-if="errors.region" class="error" role="alert">{{ errors.region }}</span>
    </label>

    <label class="field" for="addr-line">
      <span class="label">详细地址</span>
      <textarea
        id="addr-line"
        v-model.trim="address.line"
        class="input area"
        :class="{ invalid: errors.line }"
        name="street-address"
        autocomplete="street-address"
        placeholder="街道、门牌、楼栋"
        maxlength="80"
        rows="3"
      />
      <span v-if="errors.line" class="error" role="alert">{{ errors.line }}</span>
    </label>
  </div>
</template>

<style scoped>
.form {
  padding: 8px 16px 24px;
}

.field {
  display: block;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}

.label {
  display: block;
  font-size: 12px;
  color: var(--muted);
}

.input {
  display: block;
  width: 100%;
  margin-top: 8px;
  min-height: 44px;
  border: 0;
  background: transparent;
  font-size: 16px;
  line-height: 1.5;
  outline: none;
  resize: none;
}

.area {
  min-height: 88px;
  padding-top: 4px;
}

.input.invalid {
  color: var(--danger);
}

.error {
  display: block;
  margin-top: 6px;
  font-size: 12px;
  color: var(--danger);
}
</style>
