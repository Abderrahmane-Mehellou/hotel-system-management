import Chart from 'react-apexcharts'
import { ChartNoAxesCombined } from 'lucide-react'

function OverviewChart({ data }) {
    const dailyTrends = data?.trends?.daily ?? []
    const currency = data?.finance?.currency ?? 'DZD'

    const hasRevenue = dailyTrends.some((item) => Number(item.revenue) > 0)

    const hasOccupancy = dailyTrends.some(
        (item) => Number(item.occupancyRate) > 0
    )

    const hasChartData = hasRevenue || hasOccupancy

    const formatCurrency = (value) =>
        new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency,
            maximumFractionDigits: 0,
        }).format(value)

    const options = {
        chart: {
            type: 'line',
            toolbar: { show: false },
            zoom: { enabled: false },
        },
        colors: ['#B08540', '#3B82F6'],
        stroke: {
            curve: 'smooth',
            width: 3,
        },
        fill: {
            type: 'gradient',
            gradient: {
                opacityFrom: 0.25,
                opacityTo: 0.02,
            },
        },
        dataLabels: { enabled: false },
        xaxis: {
            categories: dailyTrends.map((item) => item.date),
        },
        yaxis: [
            {
                seriesName: 'Revenue',
                title: { text: `Revenue (${currency})` },
                labels: {
                    formatter: (value) =>
                        new Intl.NumberFormat(undefined, {
                            notation: 'compact',
                            maximumFractionDigits: 1,
                        }).format(value),
                },
            },
            {
                seriesName: 'Occupancy',
                opposite: true,
                min: 0,
                max: 100,
                title: { text: 'Occupancy (%)' },
                labels: {
                    formatter: (value) => `${value}%`,
                },
            },
        ],
        tooltip: {
            shared: true,
            y: [
                { formatter: (value) => formatCurrency(value) },
                { formatter: (value) => `${value}%` },
            ],
        },
        legend: { show: true },
    }

    const series = [
        {
            name: 'Revenue',
            type: 'area',
            data: dailyTrends.map((item) => Number(item.revenue)),
        },
        {
            name: 'Occupancy',
            type: 'line',
            data: dailyTrends.map((item) => Number(item.occupancyRate)),
        },
    ]

    console.log('Chart dailyTrends:', dailyTrends)
    console.log('Chart series:', series)
    console.log('Chart hasChartData:', hasChartData)

    console.log('Chart numeric data:', JSON.stringify(series, null, 2))

    return (
        <div className="col-span-2 rounded-xl border border-border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                    <h2 className="mb-2 text-lg font-semibold text-card-foreground">
                        Revenue Overview
                    </h2>

                    <h3 className="text-sm font-semibold text-secondary-foreground">
                        Revenue and occupancy trends
                    </h3>
                </div>

                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#B08540]" />
                        <span>Revenue</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                        <span>Occupancy</span>
                    </div>
                </div>
            </div>

            {!hasChartData ? (
                <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                        <ChartNoAxesCombined className="h-7 w-7 text-muted-foreground" />
                    </div>

                    <h4 className="mb-2 text-sm font-semibold text-foreground">
                        No chart data available
                    </h4>

                    <p className="max-w-[260px] text-sm leading-relaxed text-muted-foreground">
                        Revenue and occupancy trends will appear here once your
                        hotel starts receiving payments and reservations.
                    </p>
                </div>
            ) : (
                <Chart
                    options={{
                        chart: {
                            type: 'line',
                            toolbar: { show: false },
                        },
                        stroke: {
                            curve: 'smooth',
                            width: 3,
                        },
                        xaxis: {
                            categories: dailyTrends.map((item) => item.date),
                        },
                        colors: ['#B08540', '#3B82F6'],
                        legend: {
                            show: true,
                        },
                    }}
                    series={[
                        {
                            name: 'Revenue',
                            type: 'area',
                            data: dailyTrends.map((item) =>
                                Number(item.revenue)
                            ),
                        },
                        {
                            name: 'Occupancy',
                            type: 'line',
                            data: dailyTrends.map((item) =>
                                Number(item.occupancyRate)
                            ),
                        },
                    ]}
                    type="line"
                    height={350}
                />
            )}
        </div>
    )
}

export default OverviewChart
