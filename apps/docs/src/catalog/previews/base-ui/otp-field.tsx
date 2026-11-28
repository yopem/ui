import { Box } from "@registry/providers/base-ui/components/ui/box"
import {
  OTPField,
  OTPFieldInput,
} from "@registry/providers/base-ui/components/ui/otp-field"

const OTP_LENGTH = 6

const OTP_SLOT_KEYS = Array.from(
  { length: OTP_LENGTH },
  (_, i) => `otp-slot-${i}`,
)

export function Preview() {
  return (
    <Box
      render={
        <label aria-label="One-time password" htmlFor="otp-first-character" />
      }
    >
      <OTPField length={OTP_LENGTH}>
        {OTP_SLOT_KEYS.map((slotKey, index) => (
          <OTPFieldInput
            key={slotKey}
            id={index === 0 ? "otp-first-character" : undefined}
            aria-label={`Character ${index + 1} of ${OTP_LENGTH}`}
          />
        ))}
      </OTPField>
    </Box>
  )
}
