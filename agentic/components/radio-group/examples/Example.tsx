import { useState } from "react"
import { RadioGroup } from "../../../../src/Choices"
import "../../../../src/button.css"
import "../../../../src/field-tokens.css"
import "../../../../src/motion.css"
export function Example() {
  const [value, setValue] = useState<string>('')
  return <RadioGroup label="Preferences" value={value} onChange={setValue} options={[{value: "email", label: "Email"}, {value: "sms", label: "SMS"}]} />
}
