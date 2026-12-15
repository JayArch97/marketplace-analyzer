"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const description = "An interactive area chart"

const chartData = [
  { date: "2024-04-01", low: 222, high: 150 },
  { date: "2024-04-02", low: 97, high: 180 },
  { date: "2024-04-03", low: 167, high: 120 },
  { date: "2024-04-04", low: 242, high: 260 },
  { date: "2024-04-05", low: 373, high: 290 },
  { date: "2024-04-06", low: 301, high: 340 },
  { date: "2024-04-07", low: 245, high: 180 },
  { date: "2024-04-08", low: 409, high: 320 },
  { date: "2024-04-09", low: 59, high: 110 },
  { date: "2024-04-10", low: 261, high: 190 },
  { date: "2024-04-11", low: 327, high: 350 },
  { date: "2024-04-12", low: 292, high: 210 },
  { date: "2024-04-13", low: 342, high: 380 },
  { date: "2024-04-14", low: 137, high: 220 },
  { date: "2024-04-15", low: 120, high: 170 },
  { date: "2024-04-16", low: 138, high: 190 },
  { date: "2024-04-17", low: 446, high: 360 },
  { date: "2024-04-18", low: 364, high: 410 },
  { date: "2024-04-19", low: 243, high: 180 },
  { date: "2024-04-20", low: 89, high: 150 },
  { date: "2024-04-21", low: 137, high: 200 },
  { date: "2024-04-22", low: 224, high: 170 },
  { date: "2024-04-23", low: 138, high: 230 },
  { date: "2024-04-24", low: 387, high: 290 },
  { date: "2024-04-25", low: 215, high: 250 },
  { date: "2024-04-26", low: 75, high: 130 },
  { date: "2024-04-27", low: 383, high: 420 },
  { date: "2024-04-28", low: 122, high: 180 },
  { date: "2024-04-29", low: 315, high: 240 },
  { date: "2024-04-30", low: 454, high: 380 },
  { date: "2024-05-01", low: 165, high: 220 },
  { date: "2024-05-02", low: 293, high: 310 },
  { date: "2024-05-03", low: 247, high: 190 },
  { date: "2024-05-04", low: 385, high: 420 },
  { date: "2024-05-05", low: 481, high: 390 },
  { date: "2024-05-06", low: 498, high: 520 },
  { date: "2024-05-07", low: 388, high: 300 },
  { date: "2024-05-08", low: 149, high: 210 },
  { date: "2024-05-09", low: 227, high: 180 },
  { date: "2024-05-10", low: 293, high: 330 },
  { date: "2024-05-11", low: 335, high: 270 },
  { date: "2024-05-12", low: 197, high: 240 },
  { date: "2024-05-13", low: 197, high: 160 },
  { date: "2024-05-14", low: 448, high: 490 },
  { date: "2024-05-15", low: 473, high: 380 },
  { date: "2024-05-16", low: 338, high: 400 },
  { date: "2024-05-17", low: 499, high: 420 },
  { date: "2024-05-18", low: 315, high: 350 },
  { date: "2024-05-19", low: 235, high: 180 },
  { date: "2024-05-20", low: 177, high: 230 },
  { date: "2024-05-21", low: 82, high: 140 },
  { date: "2024-05-22", low: 81, high: 120 },
  { date: "2024-05-23", low: 252, high: 290 },
  { date: "2024-05-24", low: 294, high: 220 },
  { date: "2024-05-25", low: 201, high: 250 },
  { date: "2024-05-26", low: 213, high: 170 },
  { date: "2024-05-27", low: 420, high: 460 },
  { date: "2024-05-28", low: 233, high: 190 },
  { date: "2024-05-29", low: 78, high: 130 },
  { date: "2024-05-30", low: 340, high: 280 },
  { date: "2024-05-31", low: 178, high: 230 },
  { date: "2024-06-01", low: 178, high: 200 },
  { date: "2024-06-02", low: 470, high: 410 },
  { date: "2024-06-03", low: 103, high: 160 },
  { date: "2024-06-04", low: 439, high: 380 },
  { date: "2024-06-05", low: 88, high: 140 },
  { date: "2024-06-06", low: 294, high: 250 },
  { date: "2024-06-07", low: 323, high: 370 },
  { date: "2024-06-08", low: 385, high: 320 },
  { date: "2024-06-09", low: 438, high: 480 },
  { date: "2024-06-10", low: 155, high: 200 },
  { date: "2024-06-11", low: 92, high: 150 },
  { date: "2024-06-12", low: 492, high: 420 },
  { date: "2024-06-13", low: 81, high: 130 },
  { date: "2024-06-14", low: 426, high: 380 },
  { date: "2024-06-15", low: 307, high: 350 },
  { date: "2024-06-16", low: 371, high: 310 },
  { date: "2024-06-17", low: 475, high: 520 },
  { date: "2024-06-18", low: 107, high: 170 },
  { date: "2024-06-19", low: 341, high: 290 },
  { date: "2024-06-20", low: 408, high: 450 },
  { date: "2024-06-21", low: 169, high: 210 },
  { date: "2024-06-22", low: 317, high: 270 },
  { date: "2024-06-23", low: 480, high: 530 },
  { date: "2024-06-24", low: 132, high: 180 },
  { date: "2024-06-25", low: 141, high: 190 },
  { date: "2024-06-26", low: 434, high: 380 },
  { date: "2024-06-27", low: 448, high: 490 },
  { date: "2024-06-28", low: 149, high: 200 },
  { date: "2024-06-29", low: 103, high: 160 },
  { date: "2024-06-30", low: 446, high: 400 },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  low: {
    label: "low",
    color: "var(--chart-1)",
  },
  high: {
    label: "high",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function AveragePriceThroughTime() {
  const [timeRange, setTimeRange] = React.useState("90d")

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })
//Todo repla
  return (
    <Card className="pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Area Chart - Price of item over time</CardTitle>
          <CardDescription>
            {`Showing average price for the last ${new Date()}`}
          </CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger
            className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
            aria-label="Select a value"
          >
            <SelectValue placeholder="Last 3 months" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d" className="rounded-lg">
              Last 3 months
            </SelectItem>
            <SelectItem value="30d" className="rounded-lg">
              Last 30 days
            </SelectItem>
            <SelectItem value="7d" className="rounded-lg">
              Last 7 days
            </SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="filllow" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-low)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-low)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillhigh" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-high)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-high)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="high"
              type="natural"
              fill="url(#fillhigh)"
              stroke="var(--color-low)"
              stackId="a"
            />
            <Area
              dataKey="low"
              type="natural"
              fill="url(#filllow)"
              stroke="var(--color-low)"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
