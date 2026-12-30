import { useState } from "react"
import { CalendarDate } from "@internationalized/date"
import { Calendar } from "../../../../src/Calendar"
export function Example(){const [value,setValue]=useState(new CalendarDate(2026,12,30)); return <Calendar value={value} onChange={setValue} />}
