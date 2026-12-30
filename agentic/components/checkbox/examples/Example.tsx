import { useState } from "react"
import { Checkbox } from "../../../../src/Choices"
import "../../../../src/button.css"
import "../../../../src/field-tokens.css"
import "../../../../src/motion.css"
export function Example() {
  const [value, setValue] = useState<boolean>(false)
  return <Checkbox label="Preferences" checked={value} onChange={setValue} />
}
