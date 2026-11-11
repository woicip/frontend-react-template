import { DatePicker } from "@/components/ui/calendar/date-picker";
import { useState } from "react";

export default function Index(){
  const [date, setDate] = useState(new Date());

  const nextDt = new Date();
  nextDt.setMonth(nextDt.getMonth() + 1);

  return (
    <div className="w-full flex items-start gap-10">
      <div className="flex flex-col gap-2">
        <p>Single Datepicker</p>
        <DatePicker 
          date={date}
          format="ddd, DD MMMM YYYY"
          onChange={(date) => setDate(date)}
          className="w-[280px]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <p>Date Range</p>
        <DatePicker 
          dateRange
          // startDate={date}
          // endDate={nextDt}
          format="ddd, DD MMMM YYYY"
          className="flex"
          onRangeChange={(date) => {
            console.log(date)
          }}
        />
      </div>
    </div>
  )
}