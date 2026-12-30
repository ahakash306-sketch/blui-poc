import { useState } from "react"
import { Switch } from "../../../../src/Choices"
import "../../../../src/button.css"
import "../../../../src/field-tokens.css"
import "../../../../src/motion.css"
export function Example() {
  const [value, setValue] = useState<boolean>(false)
  return <Switch label="Preferences" checked={value} onChange={setValue} />
}
