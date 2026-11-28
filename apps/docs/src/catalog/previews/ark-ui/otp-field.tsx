import { Box } from "@registry/providers/ark-ui/components/ui/box"
import {
  OTPField,
  OTPFieldInput,
} from "@registry/providers/ark-ui/components/ui/otp-field"

const OTP_LENGTH = 6

const OTP_SLOT_KEYS = Array.from(
  { length: OTP_LENGTH },
  (_, i) => `otp-slot-${i}`,
)

export function Preview() {
  return (
    <Box asChild>
      <label aria-label="One-time password" htmlFor="otp-first-character">
        <OTPField>
          {OTP_SLOT_KEYS.map((slotKey, index) => (
            <OTPFieldInput
              key={slotKey}
              index={index}
              id={index === 0 ? "otp-first-character" : undefined}
              aria-label={`Character ${index + 1} of ${OTP_LENGTH}`}
            />
          ))}
        </OTPField>
      </label>
    </Box>
  )
}
