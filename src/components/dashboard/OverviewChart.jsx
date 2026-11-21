import Chart from 'react-apexcharts'

function OverviewChart() {
    const options = {
        chart: {
            type: 'area',
            toolbar: {
                show: false,
            },
        },

        stroke: {
            curve: 'smooth',
            width: 3,
        },

        xaxis: {
            categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        },

        yaxis: {
            labels: {
                formatter: (value) => `$${value}`,
            },
        },

        tooltip: {
            y: {
                formatter: (value) => `$${value}`,
            },
        },
    }

    const series = [
        {
            name: 'Revenue',
            data: [1200, 1800, 1500, 2400, 2100, 3200, 2800],
        },
    ]

    return (
        <div className="col-span-2 rounded-xl border border-border bg-card p-6">
            <div className="flex flex-row items-center justify-center">
                <div>
                    <h2 className="mb-2 text-lg font-semibold text-card-foreground">
                        Revenue Overview
                    </h2>
                    <h3 className="text-sm font-semibold text-secondary-foreground">
                        Revenue and occupancy trends
                    </h3>
                </div>

                <div>
                    <span>Revenue</span>
                    <span>Occupancy</span>
                </div>
                <div></div>
            </div>
            {/* TODO: implement when the user doesn't have any data */}
            <Chart
                options={options}
                series={series}
                type="area"
                height={350}
            />
        </div>
    )
}

export default OverviewChart
