import { Fieldset } from "@registry/providers/ark-ui/components/ui/fieldset"
import {
  OTPField,
  OTPFieldInput,
} from "@registry/providers/ark-ui/components/ui/otp-field"

const OTP_LENGTH = 6

const OTP_SLOT_KEYS = Array.from(
  { length: OTP_LENGTH },
  (_, index) => `otp-slot-${index}`,
)

export function Preview() {
  return (
    <Fieldset aria-label="One-time password">
      <OTPField placeholder="">
        {OTP_SLOT_KEYS.map((slotKey, index) => (
          <OTPFieldInput
            key={slotKey}
            index={index}
            aria-label={`Character ${index + 1} of ${OTP_LENGTH}`}
          />
        ))}
      </OTPField>
    </Fieldset>
  )
}
