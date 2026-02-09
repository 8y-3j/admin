import { Component } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from "apexcharts";


import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';


import { Chart, ArcElement, Tooltip, Legend, registerables } from 'chart.js';
import { Line, Bar, Doughnut, Pie, Scatter, PolarArea, Radar, Bubble } from 'react-chartjs-2';
Chart.register(...registerables, ArcElement, Tooltip, Legend);


export class Course_category extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [31, 21, 15, 10, 23],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    width: 220,
                    type: 'pie',
                    sparkline: {
                        enabled: true
                    }
                },
                legend: {
                    show: false,
                },
                stroke: {
                    width: 0
                },
                colors: ["var(--primary08)", "rgba(69, 214, 91, 0.8)", "rgba(243, 156, 18, 0.8)", "rgba(52, 152, 219, 0.8)", "rgba(231, 76, 60,0.8)"],
                labels: ['Sales', 'Marketing', 'IT', 'Consultancy', 'Finance'],
                responsive: [{
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: 200
                        },
                        legend: {
                            enabled: true,
                            position: 'bottom',
                        }
                    }
                }]
            }

        };
    }

    render() {
        return (
            <div className="">
                <ReactApexChart options={this.state.options} series={this.state.series} type="pie" width={220} />
            </div>

        );
    }
}

export class Total_sales extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [0, 32, 18, 58]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 115,
                    width: 180,
                    type: 'area',
                    fontFamily: 'Poppins, Arial, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    curve: 'smooth',
                    width: [1],
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["var(--primary-color)"],

                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                        colorStops: [
                            [
                                {
                                    offset: 0,
                                    color: `var(--primary02)`,
                                    opacity: 1
                                },
                                {
                                    offset: 60,
                                    color: 'var(--primary02)',
                                    opacity: 0.1
                                }
                            ],
                        ]
                    }
                },
            }

        };
    }

    render() {
        return (
            <div className="crm-card-chart">
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={115} width={180} />
            </div>

        );
    }
}

export class Revenue_generated extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [0, 32, 18, 58]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 115,
                    width: 180,
                    type: 'area',
                    fontFamily: 'Roboto, Arial, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    curve: 'smooth',
                    width: [1],
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["rgb(231, 76, 60)"],
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                        colorStops: [
                            [
                                {
                                    offset: 0,
                                    color: 'rgba(231, 76, 60, 0.2)',
                                    opacity: 1
                                },
                                {
                                    offset: 60,
                                    color: 'rgba(231, 76, 60, 0.2)',
                                    opacity: 0.1
                                }
                            ],
                        ]
                    }
                },
            }

        };
    }

    render() {
        return (
            <div className="crm-card-chart">
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={115} width={180} />
            </div>

        );
    }
}

export class New_Customer extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [0, 32, 18, 58]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 115,
                    width: 180,
                    type: 'area',
                    fontFamily: 'Roboto, Arial, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    curve: 'smooth',
                    width: [1],
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["rgb(69, 214, 91)"],
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div className="crm-card-chart">
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={115} width={180} />
            </div>

        );
    }
}

export class Order_received extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [0, 32, 18, 58]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 115,
                    width: 180,
                    type: 'area',
                    fontFamily: 'Roboto, Arial, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    curve: 'smooth',
                    width: [1],
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["rgb(52, 152, 219)"],
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div className="crm-card-chart">
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={115} width={180} />
            </div>

        );
    }
}

export class Earning_report extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Sales",
                    data: [15, 30, 22, 49, 32, 45, 30, 45, 65, 45, 25, 45],
                },
                {
                    name: "Refunds",
                    data: [8, 40, 15, 32, 45, 30, 20, 25, 18, 23, 20, 40],
                }
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "area",
                    height: 318,
                    toolbar: {
                        show: false
                    }
                },
                colors: [
                    "var(--primary-color)",
                    "rgb(69, 214, 91)",
                ],
                fill: {
                    type: 'gradient',
                    gradient: {
                        shadeIntensity: 1,
                        opacityFrom: 0.4,
                        opacityTo: 0.1,
                        stops: [0, 90, 100],
                        colorStops: [
                            [
                                {
                                    offset: 0,
                                    color: "var(--primary01)",
                                    opacity: 50
                                },
                                {
                                    offset: 75,
                                    color: "var(--primary01)",
                                    opacity: 0.1
                                },
                                {
                                    offset: 100,
                                    color: 'transparent',
                                    opacity: 0.1
                                }
                            ],
                            [
                                {
                                    offset: 0,
                                    color: 'rgba(69, 214, 91, 0.1)',
                                    opacity: 1
                                },
                                {
                                    offset: 75,
                                    color: 'rgba(69, 214, 91, 0.1)',
                                    opacity: 0.1
                                },
                                {
                                    offset: 100,
                                    color: 'transparent',
                                    opacity: 1
                                }
                            ],
                        ]
                    }
                },
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                stroke: {
                    curve: 'smooth',
                    width: [1, 1],
                    lineCap: 'round',
                },
                grid: {
                    // show: false,
                    borderColor: "#edeef1",
                    strokeDashArray: 2,
                },
                yaxis: {
                    axisBorder: {
                        show: true,
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        //   borderType: "solid",
                        color: "rgba(119, 119, 142, 0.05)",
                        width: 6,
                        offsetX: 0,
                        offsetY: 0,
                    },
                    labels: {
                        formatter: function (y) {
                            return y.toFixed(0) + "";
                        },
                    },
                },
                xaxis: {

                    categories: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "sep",
                        "oct",
                        "nov",
                        "dec",
                    ],
                    axisBorder: {
                        show: false,
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: false,
                        borderType: "solid",
                        color: "rgba(119, 119, 142, 0.05)",
                        //   width: 6,
                        offsetX: 0,
                        offsetY: 0,
                    },
                    labels: {
                        rotate: -90,
                    },
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={318} />
            </div>

        );
    }
}

export class Visitors extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [1654, 1234],
            options: {
                labels: ["Male", "Female"],
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 255,
                    type: 'donut'
                },
                dataLabels: {
                    enabled: false,
                },

                legend: {
                    show: false,
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'round',
                    // colors: "#fff",
                    width: 0,
                    dashArray: 0,
                },
                plotOptions: {
                    pie: {
                        startAngle: 0,
                        endAngle: 360,
                        expandOnClick: false,
                        donut: {
                            size: '99%',
                            background: 'transparent',
                            labels: {
                                show: true,
                                name: {
                                    show: true,
                                    fontSize: '20px',
                                    color: '#495057',
                                    offsetY: -4
                                },
                                value: {
                                    show: true,
                                    fontSize: '18px',
                                    color: undefined,
                                    offsetY: 8,
                                    formatter: function (val) {
                                        return val + "%"
                                    }
                                },
                                total: {
                                    show: true,
                                    showAlways: true,
                                    label: 'Total',
                                    fontSize: '22px',
                                    fontWeight: 300,
                                    color: '#495057',
                                }

                            }
                        }
                    }
                },
                colors: ["var(--primary-color)", "rgba(69, 214, 91, 1)"],
            }

        };
    }

    render() {
        return (
            <div className="py-3 my-2">
                <ReactApexChart options={this.state.options} series={this.state.series} type="donut" height={255} />
            </div>

        );
    }
}

export class Customer_activity extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "New Customers",
                    data: [12, 20, 16, 21, 17, 22],
                },
                {
                    name: "Return Customers",
                    data: [20, 12, 14, 12, 19, 15],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 125,
                    toolbar: {
                        show: false
                    }
                },
                colors: [
                    "var(--primary-color)",
                    "rgb(69, 214, 91)"
                ],
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: false,
                },
                stroke: {
                    curve: 'smooth',
                    width: [1, 1]
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    axisTicks: {
                        show: false,
                    },
                    labels: {
                        show: false,
                        formatter: function (y) {
                            return y.toFixed(0) + "";
                        },
                    },
                },
                xaxis: {
                    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                    labels: {
                        show: false,
                    },
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={125} />
            </div>

        );
    }
}

export class Audience_report extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: 'Views',
                    type: 'column',
                    data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 45, 35]
                },
                {
                    name: 'Followers',
                    type: 'column',
                    data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43, 27]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    toolbar: {
                        show: false
                    },
                    height: 250,
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    show: true,
                    width: 5,
                    colors: ['transparent']
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: "16%",
                    }
                },
                colors: ["var(--primary-color)", 'rgb(69, 214, 91)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={250} />
            </div>

        );
    }
}

export class Session_user extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    type: 'rangeArea',
                    name: 'Session Duration',
                    data: [
                        {
                            x: 'Jan',
                            y: [1100, 1900]
                        },
                        {
                            x: 'Feb',
                            y: [1200, 1800]
                        },
                        {
                            x: 'Mar',
                            y: [900, 2900]
                        },
                        {
                            x: 'Apr',
                            y: [1400, 2700]
                        },
                        {
                            x: 'May',
                            y: [2600, 3900]
                        },
                        {
                            x: 'Jun',
                            y: [500, 1700]
                        },
                        {
                            x: 'Jul',
                            y: [1900, 2300]
                        },
                        {
                            x: 'Aug',
                            y: [1000, 1500]
                        },
                        {
                            x: 'Sep',
                            y: [1100, 1900]
                        },
                        {
                            x: 'Oct',
                            y: [1200, 1800]
                        },
                        {
                            x: 'Nov',
                            y: [900, 2900]
                        },
                        {
                            x: 'Dec',
                            y: [1400, 2700]
                        },
                    ]
                },
                {
                    type: 'rangeArea',
                    name: 'Session Duration',
                    data: [
                        {
                            x: 'Jan',
                            y: [3100, 3400]
                        },
                        {
                            x: 'Feb',
                            y: [4200, 5200]
                        },
                        {
                            x: 'Mar',
                            y: [3900, 4900]
                        },
                        {
                            x: 'Apr',
                            y: [3400, 3900]
                        },
                        {
                            x: 'May',
                            y: [5100, 5900]
                        },
                        {
                            x: 'Jun',
                            y: [5400, 6700]
                        },
                        {
                            x: 'Jul',
                            y: [4300, 4600]
                        },
                        {
                            x: 'Aug',
                            y: [2100, 2900]
                        },
                        {
                            x: 'Sep',
                            y: [3100, 3400]
                        },
                        {
                            x: 'Oct',
                            y: [4200, 5200]
                        },
                        {
                            x: 'Nov',
                            y: [3900, 4900]
                        },
                        {
                            x: 'Dec',
                            y: [3400, 3900]
                        },
                    ]
                },
                {
                    type: 'line',
                    name: 'Total New Users',
                    data: [
                        {
                            x: 'Jan',
                            y: 1500
                        },
                        {
                            x: 'Feb',
                            y: 1700
                        },
                        {
                            x: 'Mar',
                            y: 1900
                        },
                        {
                            x: 'Apr',
                            y: 2200
                        },
                        {
                            x: 'May',
                            y: 3000
                        },
                        {
                            x: 'Jun',
                            y: 1000
                        },
                        {
                            x: 'Jul',
                            y: 2100
                        },
                        {
                            x: 'Aug',
                            y: 1200
                        },
                        {
                            x: 'Sep',
                            y: 1600
                        },
                        {
                            x: 'Oct',
                            y: 1500
                        },
                        {
                            x: 'Nov',
                            y: 2000
                        },
                        {
                            x: 'Dec',
                            y: 2000
                        }
                    ]
                },
                {
                    type: 'line',
                    name: 'Total New Users',
                    data: [
                        {
                            x: 'Jan',
                            y: 3300
                        },
                        {
                            x: 'Feb',
                            y: 4900
                        },
                        {
                            x: 'Mar',
                            y: 4300
                        },
                        {
                            x: 'Apr',
                            y: 3700
                        },
                        {
                            x: 'May',
                            y: 5500
                        },
                        {
                            x: 'Jun',
                            y: 5900
                        },
                        {
                            x: 'Jul',
                            y: 4500
                        },
                        {
                            x: 'Aug',
                            y: 2400
                        },
                        {
                            x: 'Sep',
                            y: 3300
                        },
                        {
                            x: 'Oct',
                            y: 4700
                        },
                        {
                            x: 'Nov',
                            y: 4300
                        },
                        {
                            x: 'Dec',
                            y: 3600
                        }
                    ]
                }
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 405,
                    type: 'rangeArea',
                    animations: {
                        speed: 500
                    }
                },
                colors: ["var(--primary02)", "rgba(69, 214, 91, 0.2)", "var(--primary-color)", "rgb(69, 214, 91)"],
                dataLabels: {
                    enabled: false
                },
                fill: {
                    opacity: [0.24, 0.24, 1, 1]
                },
                stroke: {
                    curve: 'smooth',
                    width: [0, 0, 1, 1]
                },
                legend: {
                    show: true,
                    customLegendItems: ['Previous Year', 'This Year'],
                    position: "bottom",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                markers: {
                    hover: {
                        sizeOffset: 5
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="rangeArea" height={405} />
            </div>

        );
    }
}

export class Session extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [1754, 1234, 878, 270],
            options: {
                labels: ["Mobile", "Tablet", "Desktop", "Others"],
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 220,
                    type: 'donut',
                },
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: false,
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'round',
                    width: 0,
                    dashArray: 0,
                },
                plotOptions: {
                    pie: {
                        expandOnClick: false,
                        donut: {
                            size: '99%',
                            background: 'transparent',
                            labels: {
                                show: true,
                                name: {
                                    show: true,
                                    fontSize: '20px',
                                    color: '#495057',
                                    offsetY: -4
                                },
                                value: {
                                    show: true,
                                    fontSize: '18px',
                                    color: undefined,
                                    offsetY: 8,
                                    formatter: function (val) {
                                        return val + "%"
                                    }
                                },
                                total: {
                                    show: true,
                                    showAlways: true,
                                    label: 'Total',
                                    fontSize: '22px',
                                    fontWeight: 300,
                                    color: '#495057',
                                }
                            }
                        }
                    }
                },
                colors: ["var(--primary-color)", "rgb(69, 214, 91)", "rgb(46, 204, 113)", "rgb(243, 156, 18)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="donut" height={220} />
            </div>

        );
    }
}

export class Country_session extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: 'Session',
                    data: [14, 12, 5, 17, 23, 21, 18, 13, 13, 19, 13, 13],
                    type: 'bar',
                },
                {
                    name: 'Bounce Rate',
                    data: [5, 12, 20, 10, 5, 21, 26, 21, 10, 24, 20, 15],
                    type: 'area',
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 315,
                    zoom: {
                        enabled: false
                    },
                },
                dataLabels: {
                    enabled: false,
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: "5%",
                        dataLabels: {
                            position: 'top',
                        },
                    }
                },
                colors: ["var(--primary-color)", "var(--primary005)"],
                stroke: {
                    curve: ['smooth', 'stepline'],
                    width: [0, 0],
                },
                xaxis: {
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    axisBorder: {
                        color: '#e9e9e9',
                    },
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={315} />
            </div>

        );
    }
}

export class Total_sales_ecommerce extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [54, 38, 56, 24, 65]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },

                colors: ['var(--primary-color)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Total_expenses_ecommerce extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [24, 54, 15, 42, 16]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {

                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(52, 152, 219)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Total_visitors_ecommerce extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [15, 42, 16, 44, 24]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(69, 214, 91)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Total_order_ecommerce extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [54, 38, 56, 24, 65]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {

                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(243, 156, 18)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Sales_overview_ecommerce extends Component {
    constructor(props) {
        super(props);

        this.state = {

            series: [92],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 250,
                    type: 'radialBar',
                    offsetX: 0,
                    offsetY: 10
                },
                plotOptions: {
                    radialBar: {
                        startAngle: -135,
                        endAngle: 135,
                        hollow: {
                            size: "60%"
                        },
                        dataLabels: {
                            name: {
                                fontSize: '16px',
                                color: undefined,
                                offsetY: 30
                            },
                            value: {
                                offsetY: -10,
                                fontSize: '22px',
                                color: undefined,
                                formatter: function (val) {
                                    return val + "%";
                                }
                            }
                        }
                    }
                },
                colors: ['var(--primary-color)'],
                fill: {
                    type: 'solid',
                    gradient: {
                        shade: 'dark',
                        type: "horizontal",
                        shadeIntensity: 0.5,
                        gradientToColors: ["#b94eed"],
                        inverseColors: false,
                        opacityFrom: 1,
                        opacityTo: 1,
                        stops: [0, 100]
                    },
                },
                stroke: {
                    dashArray: 3
                },
                labels: ['Profit'],
            },


        };
    }



    render() {
        return (
            <div id="chart">
                <ReactApexChart className="mb-5" options={this.state.options} series={this.state.series} type="radialBar" height={250} />
            </div>
        );
    }
}

export class Top_selling_ecommerce extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Electronics",
                    data: [44, 42, 57, 86, 58, 55, 70, 43, 23, 54, 77, 34],
                },
                {
                    name: "Fashion",
                    data: [74, 72, 87, 116, 88, 85, 100, 73, 53, 84, 107, 64],
                },
                {
                    name: "Furniture",
                    data: [84, 82, 97, 126, 98, 95, 110, 83, 63, 94, 117, 74],
                },
                {
                    name: "Beauty",
                    data: [34, 22, 37, 56, 21, 35, 60, 34, 56, 78, 89, 53],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    stacked: true,
                    type: "bar",
                    height: 332,
                },
                grid: {
                    borderColor: "#f5f4f4",
                    strokeDashArray: 5,
                    yaxis: {
                        lines: {
                            show: true, // Ensure y-axis grids are shown
                        },
                    },
                },
                colors: [
                    "var(--primary-color)",
                    "rgb(69, 214, 91)",
                    "rgb(243, 156, 18)",
                    "rgb(52, 152, 219)",
                ],
                plotOptions: {
                    bar: {
                        columnWidth: "2%",
                    },
                },
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: true,
                    position: "bottom",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                yaxis: {
                    title: {
                        text: "Total Sales",
                        style: {
                            color: "#adb5be",
                            fontSize: "14px",
                            fontFamily: "Poppins, sans-serif",
                            fontWeight: 600,
                            cssClass: "apexcharts-yaxis-label",
                        },
                    },
                    axisBorder: {
                        show: true,
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: true,
                        color: "rgba(119, 119, 142, 0.05)",
                        width: 6,
                        offsetX: 0,
                        offsetY: 0,
                    },
                    labels: {
                        formatter: function (y) {
                            return y.toFixed(0) + "";
                        },
                    },
                },
                xaxis: {

                    categories: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "sep",
                        "oct",
                        "nov",
                        "dec",
                    ],
                    axisBorder: {
                        show: false,
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: false,
                        borderType: "solid",
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    labels: {
                        rotate: -90,
                    },
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={330} />
            </div>

        );
    }
}

export class Revenue_analytics_crm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    type: 'line',
                    name: 'Profit',
                    data: [
                        {
                            x: 'Jan',
                            y: 100
                        },
                        {
                            x: 'Feb',
                            y: 210
                        },
                        {
                            x: 'Mar',
                            y: 180
                        },
                        {
                            x: 'Apr',
                            y: 454
                        },
                        {
                            x: 'May',
                            y: 230
                        },
                        {
                            x: 'Jun',
                            y: 320
                        },
                        {
                            x: 'Jul',
                            y: 656
                        },
                        {
                            x: 'Aug',
                            y: 830
                        },
                        {
                            x: 'Sep',
                            y: 350
                        },
                        {
                            x: 'Oct',
                            y: 350
                        },
                        {
                            x: 'Nov',
                            y: 210
                        },
                        {
                            x: 'Dec',
                            y: 410
                        }
                    ]
                },
                {
                    type: 'line',
                    name: 'Revenue',

                    data: [
                        {
                            x: 'Jan',
                            y: 180
                        },
                        {
                            x: 'Feb',
                            y: 620
                        },
                        {
                            x: 'Mar',
                            y: 476
                        },
                        {
                            x: 'Apr',
                            y: 220
                        },
                        {
                            x: 'May',
                            y: 520
                        },
                        {
                            x: 'Jun',
                            y: 780
                        },
                        {
                            x: 'Jul',
                            y: 435
                        },
                        {
                            x: 'Aug',
                            y: 515
                        },
                        {
                            x: 'Sep',
                            y: 738
                        },
                        {
                            x: 'Oct',
                            y: 454
                        },
                        {
                            x: 'Nov',
                            y: 525
                        },
                        {
                            x: 'Dec',
                            y: 230
                        }
                    ]
                },
                {
                    type: 'line',
                    name: 'Sales',
                    data: [
                        {
                            x: 'Jan',
                            y: 200
                        },
                        {
                            x: 'Feb',
                            y: 530
                        },
                        {
                            x: 'Mar',
                            y: 110
                        },
                        {
                            x: 'Apr',
                            y: 130
                        },
                        {
                            x: 'May',
                            y: 480
                        },
                        {
                            x: 'Jun',
                            y: 520
                        },
                        {
                            x: 'Jul',
                            y: 780
                        },
                        {
                            x: 'Aug',
                            y: 435
                        },
                        {
                            x: 'Sep',
                            y: 475
                        },
                        {
                            x: 'Oct',
                            y: 738
                        },
                        {
                            x: 'Nov',
                            y: 454
                        },
                        {
                            x: 'Dec',
                            y: 480
                        }
                    ]
                },

            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 350,
                    animations: {
                        speed: 500
                    }
                },
                colors: ["var(--primary-color)", "rgb(69, 214, 91)", "rgb(243, 156, 18)"],
                dataLabels: {
                    enabled: false
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                stroke: {
                    curve: 'smooth',
                    width: [1, 1, 1],
                },
                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                },
                yaxis: {
                    labels: {
                        formatter: function (value) {
                            return "$" + value;
                        }
                    },
                },
                tooltip: {
                    y: [{
                        formatter: function (e) {
                            return void 0 !== e ? "$" + e.toFixed(0) : e
                        }
                    }, {
                        formatter: function (e) {
                            return void 0 !== e ? "$" + e.toFixed(0) : e
                        }
                    }, {
                        formatter: function (e) {
                            return void 0 !== e ? e.toFixed(0) : e
                        }
                    }]
                },
                legend: {
                    show: true,
                    customLegendItems: ['Profit', 'Revenue', 'Sales'],
                    position: "bottom",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                title: {
                    align: 'left',
                    style: {
                        fontSize: '.8125rem',
                        fontWeight: 'semibold',
                        color: '#8c9097'
                    },
                },
                markers: {
                    hover: {
                        sizeOffset: 5
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={350} />
            </div>

        );
    }
}

export class Leads_bysource_crm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [44, 55, 13, 43],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    width: 220,
                    height: 220,
                    type: "pie",
                },
                colors: ["var(--primary08)", "rgba(69, 214, 91, 0.8)", "rgba(243, 156, 18, 0.8)", "rgba(231, 76, 60, 0.8)"],
                labels: ["Mobile", "Desktop", "Laptop", "Tablet"],
                legend: {
                    show: false,
                },
                stroke: {
                    width: 0
                },
                dataLabels: {
                    enabled: true,
                    dropShadow: {
                        enabled: false,
                    },
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="pie" height={220} width={220} />
            </div>

        );
    }
}

export class Total_deals_crm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Deals',
                data: [21, 22, 10, 28, 16, 21, 13, 19]
            }],
            options: {
                chart: {

                    height: 412,
                    type: 'bar',
                    events: {

                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        },

                        click: function () {
                        }
                    },
                    toolbar: {
                        show: false,
                    }
                },
                colors: ['var(--primary-color)', 'rgb(69, 214, 91)', 'rgb(243, 156, 18)', 'rgb(52, 152, 219)', 'rgb(46, 204, 113)', 'rgb(231, 76, 60)', 'rgb(0, 177, 163)', 'rgb(255, 116, 23)'],
                plotOptions: {
                    bar: {
                        barHeight: '2%',
                        distributed: true,
                        horizontal: true,
                    }
                },
                dataLabels: {
                    enabled: false
                },
                legend: {
                    show: false
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                xaxis: {
                    categories: [
                        ['New Deal'],
                        ['Qualified Deal'],
                        ['Renewal Deal'],
                        ['Referral Deal'],
                        ['Won Deal'],
                        ['Lost Deal'],
                        ['Negotiation Deal'],
                        ['Proposal/Quote'],
                    ],
                    labels: {
                        show: false,
                        offsetX: 30,
                        offsetY: 30,
                        style: {
                            fontSize: '12px'
                        },
                    }
                },
                yaxis: {
                    // offsetX: 30,
                    // offsetY: 30,
                    labels: {
                        show: true,
                        style: {
                            colors: "#8c9097",
                            fontSize: '11px',
                            fontWeight: 600,
                            cssClass: 'apexcharts-yaxis-label',
                        },
                        offsetY: 8,
                    }
                },
                tooltip: {
                    enabled: true,
                    shared: false,
                    intersect: true,
                    x: {
                        show: false
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={412} />
            </div>

        );
    }
}

export class Job_application_overview_Hrm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Applications Received",
                    data: [15, 30, 22, 49, 32, 45, 30, 45, 65, 45, 25, 45],
                }
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "area",
                    height: 240,
                    toolbar: {
                        show: false
                    }
                },
                colors: [
                    "rgb(69, 214, 91)"
                ],
                fill: {
                    type: 'gradient',
                    gradient: {
                        shadeIntensity: 0.9,
                        opacityFrom: 0.4,
                        opacityTo: 0.5,
                        stops: [0, 75]
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: true,
                    position: "top",
                },
                stroke: {
                    curve: 'stepline',
                    width: [1]
                },
                yaxis: {
                    min: 0,
                    show: false
                },
                xaxis: {
                    categories: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "sep",
                        "oct",
                        "nov",
                        "dec",
                    ],
                    axisBorder: {
                        show: false,
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: false,
                        borderType: "solid",
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    labels: {
                        rotate: -90,
                    },
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="p-4 border-start border-inline-start-dashed" options={this.state.options} series={this.state.series} type="area" height={240} />
            </div>

        );
    }
}

export class Application_statistics_Hrm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Hired",
                    data: [44, 42, 57, 86, 58, 55, 70, 43, 23, 54, 77, 34],
                },
                {
                    name: "Rejected",
                    data: [-34, -22, -37, -56, -21, -35, -60, -34, -56, -78, -89, -53],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    toolbar: {
                        show: false,
                    },
                    type: "bar",
                    fontFamily: "'Poppins', sans-serif",
                    height: 353,
                    stacked: true,
                },
                colors: ["rgb(69, 214, 91)", "var(--primary-color)"],
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: "2%",
                    },
                },
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                grid: {
                    borderColor: "rgba(0,0,0,0.1)",
                    strokeDashArray: 3,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                    categories: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                    ],

                },
                yaxis: {
                    tickAmount: 4,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={353} />
            </div>

        );
    }
}

export class Total_Employee_Hrm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [1454, 1234],
            labels: ["Male", "Female"],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 250,
                    type: 'donut'
                },
                dataLabels: {
                    enabled: false,
                },

                legend: {
                    show: false,
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'round',
                    width: 0,
                    dashArray: 0,
                },
                plotOptions: {
                    pie: {
                        startAngle: 0,
                        endAngle: 360,
                        expandOnClick: false,
                        donut: {
                            size: '99%',
                            background: 'transparent',
                            labels: {
                                show: true,
                                name: {
                                    show: true,
                                    fontSize: '20px',
                                    color: '#495057',
                                    offsetY: -4
                                },
                                value: {
                                    show: true,
                                    fontSize: '18px',
                                    color: undefined,
                                    offsetY: 8,
                                    formatter: function (val) {
                                        return val + "%"
                                    }
                                },
                                total: {
                                    show: true,
                                    showAlways: true,
                                    label: 'Total',
                                    fontSize: '22px',
                                    fontWeight: 600,
                                    color: '#495057',
                                }

                            }
                        }
                    }
                },
                colors: ["var(--primary-color)", "rgba(69, 214, 91, 1)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="pt-4 pb-3" options={this.state.options} series={this.state.series} type="donut" height={250} />
            </div>

        );
    }
}

export class Statistics_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: "Price",
                data: [20, 38, 38, 72, 55, 63, 43, 76, 55, 80, 40, 80]
            }, {
                name: "Volume",
                data: [85, 65, 75, 38, 85, 35, 62, 40, 40, 64, 50, 89]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 330,
                    type: 'bar',
                    zoom: {
                        enabled: false
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: "20%",
                    }
                },
                dataLabels: {
                    enabled: false
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                stroke: {
                    show: true,
                    width: 5,
                    colors: ['transparent']
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                colors: ["var(--primary-color)", "rgb(69, 214, 91)"],
                yaxis: {
                    title: {
                        text: 'Statistics',
                        style: {
                            color: '#adb5be',
                            fontSize: '14px',
                            fontFamily: 'poppins, sans-serif',
                            fontWeight: 600,
                            cssClass: 'apexcharts-yaxis-label',
                        },
                    },
                },
                xaxis: {
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    axisBorder: {
                        show: true,
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: true,
                        borderType: 'solid',
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0
                    },
                    labels: {
                        rotate: -90
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="p-3" options={this.state.options} series={this.state.series} type="bar" height={330} />
            </div>

        );
    }
}

export class Alicia_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [54, 38, 56, 24, 65]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 20,
                    width: 80,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                // fill: {
                //     gradient: {
                //         enabled: false
                //     }
                // },
                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['var(--primary-color)'],
            }

        };
    }

    render() {
        return (
            <div className='nft_chart_width'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} />
            </div>

        );
    }
}

export class Alex_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [24, 54, 15, 42, 16]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 20,
                    width: 80,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(69, 214, 91)'],
            }

        };
    }

    render() {
        return (
            <div className='nft_chart_width'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} />
            </div>

        );
    }
}

export class Emiley_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [15, 42, 16, 44, 24]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 20,
                    width: 80,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(243, 156, 18)'],
            }

        };
    }

    render() {
        return (
            <div className='nft_chart_width'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} />
            </div>

        );
    }
}

export class Jessica_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [54, 38, 56, 24, 65]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 20,
                    width: 80,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(52, 152, 219)'],
            }

        };
    }

    render() {
        return (
            <div className='nft_chart_width'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} />
            </div>

        );
    }
}

export class Toni_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [54, 38, 56, 24, 65]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 20,
                    width: 80,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                series: [{
                    name: 'Value',
                    data: [15, 42, 16, 44, 24]
                }],
                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(46, 204, 113)'],
            }

        };
    }

    render() {
        return (
            <div className='nft_chart_width'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} />
            </div>

        );
    }
}

export class Kiara_NFT extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [15, 42, 16, 44, 24]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 20,
                    width: 80,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false
                    },
                    axisBorder: {
                        show: false
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(231, 76, 60)'],
            }

        };
    }

    render() {
        return (
            <div className='nft_chart_width'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} />
            </div>

        );
    }
}

export class Crypto_Analysis extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "REVENUE",
                    data: [
                        [1327359700000, 30.95],
                        [1327446000000, 31.34],
                        [1327532400000, 31.18],
                        [1327618800000, 31.05],
                        [1327878000000, 31.0],
                        [1327964400000, 30.95],
                        [1328050800000, 31.24],
                        [1328137200000, 31.29],
                        [1328223600000, 31.85],
                        [1328482800000, 31.86],
                        [1328569200000, 32.28],
                        [1328655600000, 32.1],
                        [1328742000000, 32.65],
                        [1328828400000, 32.21],
                        [1329087600000, 32.35],
                        [1329174000000, 32.44],
                        [1329260400000, 32.46],
                        [1329346800000, 32.86],
                        [1329433200000, 32.75],
                        [1329778800000, 32.54],
                        [1329865200000, 32.33],
                        [1329951600000, 32.97],
                        [1330038000000, 33.41],
                        [1330297200000, 33.27],
                        [1330383600000, 33.27],
                        [1330470000000, 32.89],
                        [1330556400000, 33.1],
                        [1330642800000, 33.73],
                        [1330902000000, 33.22],
                        [1330988400000, 31.99],
                        [1331074800000, 32.41],
                        [1331161200000, 33.05],
                        [1331247600000, 33.64],
                        [1331506800000, 33.56],
                        [1331593200000, 34.22],
                        [1331679600000, 33.77],
                        [1331766000000, 34.17],
                        [1331852400000, 33.82],
                        [1332111600000, 34.51],
                        [1332198000000, 33.16],
                        [1332284400000, 33.56],
                        [1332370800000, 33.71],
                        [1332457200000, 33.81],
                        [1332712800000, 34.4],
                        [1332799200000, 34.63],
                        [1332885600000, 34.46],
                        [1332972000000, 34.48],
                        [1333058400000, 34.31],
                        [1333317600000, 34.7],
                        [1333404000000, 34.31],
                        [1333490400000, 33.46],
                        [1333576800000, 33.59],
                        [1333922400000, 33.22],
                        [1334008800000, 32.61],
                        [1334095200000, 33.01],
                        [1334181600000, 33.55],
                        [1334268000000, 33.18],
                        [1334527200000, 32.84],
                        [1334613600000, 33.84],
                        [1334700000000, 33.39],
                        [1334786400000, 32.91],
                        [1334872800000, 33.06],
                        [1335132000000, 32.62],
                        [1335218400000, 32.4],
                        [1335304800000, 33.13],
                        [1335391200000, 33.26],
                        [1335477600000, 33.58],
                        [1335736800000, 33.55],
                        [1335823200000, 33.77],
                        [1335909600000, 33.76],
                        [1335996000000, 33.32],
                        [1336082400000, 32.61],
                        [1336341600000, 32.52],
                        [1336428000000, 32.67],
                        [1336514400000, 32.52],
                        [1336600800000, 31.92],
                        [1336687200000, 32.2],
                        [1336946400000, 32.23],
                        [1337032800000, 32.33],
                        [1337119200000, 32.36],
                        [1337205600000, 32.01],
                        [1337292000000, 31.31],
                        [1337551200000, 32.01],
                        [1337637600000, 32.01],
                        [1337724000000, 32.18],
                        [1337810400000, 31.54],
                        [1337896800000, 31.6],
                        [1338242400000, 32.05],
                        [1338328800000, 31.29],
                        [1338415200000, 31.05],
                        [1338501600000, 29.82],
                        [1338760800000, 30.31],
                        [1338847200000, 30.7],
                        [1338933600000, 31.69],
                        [1339020000000, 31.32],
                        [1339106400000, 31.65],
                        [1339365600000, 31.13],
                        [1339452000000, 31.77],
                        [1339538400000, 31.79],
                        [1339624800000, 31.67],
                        [1339711200000, 32.39],
                        [1339970400000, 32.63],
                        [1340056800000, 32.89],
                        [1340143200000, 31.99],
                        [1340229600000, 31.23],
                        [1340316000000, 31.57],
                        [1340575200000, 30.84],
                        [1340661600000, 31.07],
                        [1340748000000, 31.41],
                        [1340834400000, 31.17],
                        [1340920800000, 32.37],
                        [1341180000000, 32.19],
                        [1341266400000, 32.51],
                        [1341439200000, 32.53],
                        [1341525600000, 31.37],
                        [1341784800000, 30.43],
                        [1341871200000, 30.44],
                        [1341957600000, 30.2],
                        [1342044000000, 30.14],
                        [1342130400000, 30.65],
                        [1342389600000, 30.4],
                        [1342476000000, 30.65],
                        [1342562400000, 31.43],
                        [1342648800000, 31.89],
                        [1342735200000, 31.38],
                        [1342994400000, 30.64],
                        [1343080800000, 30.02],
                        [1343167200000, 30.33],
                        [1343253600000, 30.95],
                        [1343340000000, 31.89],
                        [1343599200000, 31.01],
                        [1343685600000, 30.88],
                        [1343772000000, 30.69],
                        [1343858400000, 30.58],
                        [1343944800000, 32.02],
                        [1344204000000, 32.14],
                        [1344290400000, 32.37],
                        [1344376800000, 32.51],
                        [1344463200000, 32.65],
                        [1344549600000, 32.64],
                        [1344808800000, 32.27],
                        [1344895200000, 32.1],
                        [1344981600000, 32.91],
                        [1345068000000, 33.65],
                        [1345154400000, 33.8],
                        [1345413600000, 33.92],
                        [1345500000000, 33.75],
                        [1345586400000, 33.84],
                        [1345672800000, 33.5],
                        [1345759200000, 32.26],
                        [1346018400000, 32.32],
                        [1346104800000, 32.06],
                        [1346191200000, 31.96],
                        [1346277600000, 31.46],
                        [1346364000000, 31.27],
                        [1346709600000, 31.43],
                        [1346796000000, 32.26],
                        [1346882400000, 32.79],
                        [1346968800000, 32.46],
                        [1347228000000, 32.13],
                        [1347314400000, 32.43],
                        [1347400800000, 32.42],
                        [1347487200000, 32.81],
                        [1347573600000, 33.34],
                        [1347832800000, 33.41],
                        [1347919200000, 32.57],
                        [1348005600000, 33.12],
                        [1348092000000, 34.53],
                        [1348178400000, 33.83],
                        [1348437600000, 33.41],
                        [1348524000000, 32.9],
                        [1348610400000, 32.53],
                        [1348696800000, 32.8],
                        [1348783200000, 32.44],
                        [1349042400000, 32.62],
                        [1349128800000, 32.57],
                        [1349215200000, 32.6],
                        [1349301600000, 32.68],
                        [1349388000000, 32.47],
                        [1349647200000, 32.23],
                        [1349733600000, 31.68],
                        [1349820000000, 31.51],
                        [1349906400000, 31.78],
                        [1349992800000, 31.94],
                        [1350252000000, 32.33],
                        [1350338400000, 33.24],
                        [1350424800000, 33.44],
                        [1350511200000, 33.48],
                        [1350597600000, 33.24],
                        [1350856800000, 33.49],
                        [1350943200000, 33.31],
                        [1351029600000, 33.36],
                        [1351116000000, 33.4],
                        [1351202400000, 34.01],
                        [1351638000000, 34.02],
                        [1351724400000, 34.36],
                        [1351810800000, 34.39],
                        [1352070000000, 34.24],
                        [1352156400000, 34.39],
                        [1352242800000, 33.47],
                        [1352329200000, 32.98],
                        [1352415600000, 32.9],
                        [1352674800000, 32.7],
                        [1352761200000, 32.54],
                        [1352847600000, 32.23],
                        [1352934000000, 32.64],
                        [1353020400000, 32.65],
                        [1353279600000, 32.92],
                        [1353366000000, 32.64],
                        [1353452400000, 32.84],
                        [1353625200000, 33.4],
                        [1353884400000, 33.3],
                        [1353970800000, 33.18],
                        [1354057200000, 33.88],
                        [1354143600000, 34.09],
                        [1354230000000, 34.61],
                        [1354489200000, 34.7],
                        [1354575600000, 35.3],
                        [1354662000000, 35.4],
                        [1354748400000, 35.14],
                        [1354834800000, 35.48],
                        [1355094000000, 35.75],
                        [1355180400000, 35.54],
                        [1355266800000, 35.96],
                        [1355353200000, 35.53],
                        [1355439600000, 37.56],
                        [1355698800000, 37.42],
                        [1355785200000, 37.49],
                        [1355871600000, 38.09],
                        [1355958000000, 37.87],
                        [1356044400000, 37.71],
                        [1356303600000, 37.53],
                        [1356476400000, 37.55],
                        [1356562800000, 37.3],
                        [1356649200000, 36.9],
                        [1356908400000, 37.68],
                        [1357081200000, 38.34],
                        [1357167600000, 37.75],
                        [1357254000000, 38.13],
                        [1357513200000, 37.94],
                        [1357599600000, 38.14],
                        [1357686000000, 38.66],
                        [1357772400000, 38.62],
                        [1357858800000, 38.09],
                        [1358118000000, 38.16],
                        [1358204400000, 38.15],
                        [1358290800000, 37.88],
                        [1358377200000, 37.73],
                        [1358463600000, 37.98],
                        [1358809200000, 37.95],
                        [1358895600000, 38.25],
                        [1358982000000, 38.1],
                        [1359068400000, 38.32],
                        [1359327600000, 38.24],
                        [1359414000000, 38.52],
                        [1359500400000, 37.94],
                        [1359586800000, 37.83],
                        [1359673200000, 38.34],
                        [1359932400000, 38.1],
                        [1360018800000, 38.51],
                        [1360105200000, 38.4],
                        [1360191600000, 38.07],
                        [1360278000000, 39.12],
                        [1360537200000, 38.64],
                        [1360623600000, 38.89],
                        [1360710000000, 38.81],
                        [1360796400000, 38.61],
                        [1360882800000, 38.63],
                        [1361228400000, 38.99],
                        [1361314800000, 38.77],
                        [1361401200000, 38.34],
                        [1361487600000, 38.55],
                        [1361746800000, 38.11],
                        [1361833200000, 38.59],
                        [1361919600000, 39.6],
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    id: "chartD",
                    type: "line",
                    height: 300,
                    zoom: {
                        autoScaleYaxis: false,
                    },
                },
                colors: ["var(--primary-color)"],
                dataLabels: {
                    enabled: false,
                },
                markers: {
                    size: 0,
                    // style: "hollow",
                },
                grid: {
                    borderColor: "#f1f1f1",
                    strokeDashArray: 3,
                },
                xaxis: {
                    type: "datetime",
                    min: new Date("01 Feb 2012").getTime(),
                    axisBorder: {
                        show: true,
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: true,
                        borderType: "solid",
                        color: "rgba(119, 119, 142, 0.05)",
                        offsetX: 0,
                        offsetY: 0,
                    },
                    labels: {
                        show: true,
                        rotate: -90,
                        style: {
                            fontSize: "11px",
                            fontFamily: "poppins, sans-serif",
                            fontWeight: 400,
                            cssClass: "apexcharts-xaxis-label",
                        },
                    },
                    tooltip: {
                        enabled: false,
                    },
                },
                yaxis: {
                    title: {
                        text: "Growth",
                        style: {
                            color: "#adb5be",
                            fontSize: "14px",
                            fontFamily: "poppins, sans-serif",
                            fontWeight: 600,
                            cssClass: "apexcharts-yaxis-label",
                        },
                    },
                    labels: {
                        formatter: function (y) {
                            return y.toFixed(0) + "";
                        },
                    },
                },
                tooltip: {
                    x: {
                        format: "dd MMM yyyy",
                    },
                },
                stroke: {
                    show: true,
                    curve: "stepline",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                },
                fill: {
                    type: "solid",
                    gradient: {
                        shadeIntensity: 0.9,
                        opacityFrom: 0.4,
                        opacityTo: 0.2,
                        stops: [0, 75],
                    },
                },
                legend: {
                    position: "top",
                    show: true,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={300} />
            </div>

        );
    }
}

export class Btc_Marketcap_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 24, 65],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["var(--primary-color)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Etherium_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [24, 54, 15, 42, 16],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(69, 214, 91)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Tether_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [15, 42, 16, 44, 24],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(243, 156, 18)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Sol_Marketcap_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 24, 65],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(52, 152, 219)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Ada_Marketcap_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 24, 65],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(46, 204, 113)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Bnb_Marketcap_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 24, 65],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                grid: {
                    show: false,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                series: [
                    {
                        name: "Value",
                        data: [54, 38, 56, 24, 65],
                    },
                ],
                xaxis: {
                    axisTicks: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(231, 76, 60)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Bitcoin_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 20,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                tooltip: {
                    enabled: false,
                },

                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(185, 78, 237)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={120} />
            </div>

        );
    }
}

export class Etherium_Change_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        0, 45, 54, 38, 56, 24, 65, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46, 31, 37, 39, 62, 51, 35, 41,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 20,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                tooltip: {
                    enabled: false,
                },

                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(69, 214, 91)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={120} />
            </div>

        );
    }
}

export class Tether_Change_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        61, 27, 54, 43, 19, 46, 31, 37, 39, 0, 45, 54, 38, 56, 24, 65, 35, 27, 93, 53, 62, 51, 35, 41,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 20,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                tooltip: {
                    enabled: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(243, 156, 18)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={120} />
            </div>

        );
    }
}

export class Solana_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        61, 27, 54, 43, 19, 56, 24, 65, 35, 27, 93, 53, 46, 31, 37, 39, 0, 45, 54, 38, 62, 51, 35, 41,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 20,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                tooltip: {
                    enabled: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(52, 152, 219)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={120} />
            </div>

        );
    }
}

export class Cardano_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        61, 27, 54, 37, 39, 0, 45, 54, 38, 62, 51, 35, 41, 43, 19, 56, 24, 65, 35, 27, 93, 53, 46, 31,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 20,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                tooltip: {
                    enabled: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(46, 204, 113)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={120} />
            </div>

        );
    }
}

export class Binance_Crypto extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        62, 51, 35, 41, 43, 19, 56, 24, 65, 35, 27, 93, 53, 46, 31, 61, 27, 54, 37, 39, 0, 45, 54, 38,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 20,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                tooltip: {
                    enabled: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                colors: ["rgb(231, 76, 60)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={120} />
            </div>

        );
    }
}

export class Vacancy_Start_Jobs extends Component {
    constructor(props) {
        super(props);

        this.state = {

            series: [{
                name: 'Applications',
                type: 'column',
                data: [23, 17, 22, 27, 13, 22, 37, 21, 44, 22, 45, 35]
            }, {
                name: 'Shortlisted',
                type: 'column',
                data: [17, 12, 18, 23, 10, 17, 25, 18, 35, 18, 37, 28]
            }, {
                name: 'Rejected',
                type: 'line',
                data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43, 27]
            },
            ],
            options: {
                chart: {
                    toolbar: {
                        show: false
                    },
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 325,
                    type: 'line',
                    stacked: false,
                    fontFamily: 'Poppins, sans-serif',
                },
                grid: {
                    borderColor: '#f5f4f4',
                    strokeDashArray: 3
                },
                dataLabels: {
                    enabled: false
                },
                title: {
                    text: undefined,
                },
                stroke: {
                    show: true,
                    width: [5, 5, 1],
                    curve: 'smooth',
                },
                plotOptions: {
                    bar: {
                        columnWidth: "20%",
                        borderRadius: 3
                    }
                },
                fill: {
                    opacity: [0.85, 0.25, 1],
                    gradient: {
                        inverseColors: false,
                        shade: 'light',
                        type: "vertical",
                        opacityFrom: 0.85,
                        opacityTo: 0.55,
                        stops: [0, 100, 100, 100]
                    }
                },
                labels: ['01/01/2003', '02/01/2003', '03/01/2003', '04/01/2003', '05/01/2003', '06/01/2003', '07/01/2003',
                    '08/01/2003', '09/01/2003', '10/01/2003', '11/01/2003'
                ],
                markers: {
                    size: 0
                },
                xaxis: {
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                },
                yaxis: [
                    {
                        show: true,
                        axisTicks: {
                            show: true,
                        },
                        axisBorder: {
                            show: false,
                            color: '#4eb6d0'
                        },
                        labels: {
                            style: {
                                colors: '#4eb6d0',
                            }
                        },
                        title: {
                            text: undefined,
                        },
                    },
                    {
                        opposite: true,
                        axisTicks: {
                            show: true,
                        },
                        axisBorder: {
                            show: false,
                        },
                        labels: {
                            style: {
                                colors: '#00E396',
                            }
                        },
                        title: {
                            text: undefined,
                        },
                    },
                    {
                        opposite: true,
                        axisTicks: {
                            show: true,
                        },
                        axisBorder: {
                            show: false,
                        },
                        labels: {
                            show: false,
                        },
                        title: {
                            text: undefined,
                        }
                    },
                ],
                tooltip: {
                    shared: true,
                    intersect: false,
                    y: {
                        formatter: function (y) {
                            if (typeof y !== "undefined") {
                                return y.toFixed(0) + " points";
                            }
                            return y;

                        }
                    }
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },


                colors: ["var(--primary-color)", "rgb(69, 214, 91)", "rgb(231, 76, 60)"]
            },


        };
    }



    render() {
        return (
            <div>
                <div id="chart">
                    <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={345} />
                </div>
                <div id="html-dist"></div>
            </div>
        );
    }
}

export class Profile_Views_Jobs extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: "Views",
                data: [20, 38, 38, 72, 55, 63, 43]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 220,
                    type: 'line',
                    zoom: {
                        enabled: false
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 5,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    },
                    toolbar: { show: false }
                },
                dataLabels: {
                    enabled: false
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                stroke: {
                    curve: 'smooth',
                    width: 1
                },
                grid: {
                    borderColor: '#f5f4f4',
                    strokeDashArray: 3
                },
                colors: ["var(--primary-color)"],
                yaxis: {
                    labels: {
                        formatter: function (y) {
                            return y.toFixed(0) + "";
                        }
                    }
                },
                xaxis: {
                    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    axisBorder: {
                        show: true,
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: true,
                        borderType: 'solid',
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0
                    },
                    labels: {
                        rotate: -90
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={220} />
            </div>

        );
    }
}

export class Done_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [98, 110, 80, 145, 105, 112, 87, 148, 102]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 70,
                    type: 'area',
                    fontFamily: 'Poppins, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    width: [1],
                    curve: 'smooth'
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["var(--primary-color)"],

                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                        colorStops: [
                            [
                                {
                                    offset: 0,
                                    color: 'var(--primary02)',
                                    opacity: 1
                                },
                                {
                                    offset: 60,
                                    color: 'var(--primary02)',
                                    opacity: 0.1
                                }
                            ],
                        ]
                    },
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={70} />
            </div>

        );
    }
}

export class Overdue_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [98, 110, 80, 145, 105, 112, 87, 148, 102]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 70,
                    type: 'area',
                    fontFamily: 'Poppins, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    width: [1],
                    curve: 'smooth'
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["rgb(52, 152, 219)"],
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={70} />
            </div>

        );
    }
}

export class Total_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [98, 110, 80, 145, 105, 112, 87, 148, 102]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 70,
                    type: 'area',
                    fontFamily: 'Poppins, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    width: [1],
                    curve: 'smooth'
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["rgb(46, 204, 113)"],
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={70} />
            </div>

        );
    }
}

export class Pending_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [98, 110, 80, 145, 105, 112, 87, 148, 102]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 70,
                    type: 'area',
                    fontFamily: 'Poppins, sans-serif',
                    foreColor: '#5d6162',
                    zoom: {
                        enabled: false
                    },
                    sparkline: {
                        enabled: true
                    }
                },
                tooltip: {
                    enabled: true,
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function () {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    width: [1],
                    curve: 'smooth'
                },
                title: {
                    text: undefined,
                },
                grid: {
                    borderColor: 'transparent',
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                colors: ["rgb(231, 76, 60)"],
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.2,
                        stops: [0, 60],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={70} />
            </div>

        );
    }
}

export class Ongoing_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 45,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: '#fff',
                        opacity: 0.05
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 2,
                    dashArray: 0,
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ["rgba(243, 156, 18, 0.2)"],
                tooltip: {
                    enabled: false,
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="mt-1 w-100" id="projects-ongoing" options={this.state.options} series={this.state.series} type="line" height={45} />
            </div>

        );
    }
}

export class Project_revenue_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Income",
                    data: [44, 42, 57, 86, 58, 55, 70, 43, 23, 54, 77, 34],
                },
                {
                    name: "Expenses",
                    data: [-34, -22, -37, -56, -21, -35, -60, -34, -56, -78, -89, -53],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    toolbar: {
                        show: false,
                    },
                    type: "bar",
                    fontFamily: "'Poppins', sans-serif",
                    height: 380,
                    stacked: true,
                },
                colors: ["var(--primary-color)", "rgb(69, 214, 91)"],
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: "22%",
                    },
                },
                dataLabels: {
                    enabled: false,
                },
                stroke: {
                    show: true,
                    width: [6, 6],
                    curve: 'smooth',
                },
                legend: {
                    show: true,
                    position: "top",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                grid: {
                    borderColor: "rgba(0,0,0,0.1)",
                    strokeDashArray: 3,
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                    categories: [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                    ],

                },
                yaxis: {
                    tickAmount: 4,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={380} />
            </div>

        );
    }
}

export class Project_completed_Project extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [48],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 150,
                    width: 150,
                    type: "radialBar",
                },

                colors: ["var(--primary-color)"],
                plotOptions: {
                    radialBar: {
                        hollow: {
                            margin: 0,
                            size: "70%",
                            background: "#fff"
                        },
                        dataLabels: {
                            name: {
                                offsetY: -10,
                                color: "#4b9bfa",
                                fontSize: "10px",
                                show: false
                            },
                            value: {
                                offsetY: 5,
                                color: "#4b9bfa",
                                fontSize: "12px",
                                show: true,
                                fontWeight: 800
                            }
                        }
                    }
                },
                stroke: {
                    lineCap: "round"
                },
                labels: ["Followers"]
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="completed-pro" options={this.state.options} series={this.state.series} type="radialBar" height={150} width={150} />
            </div>

        );
    }
}

export class Completed_Courses extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'This Month',
                data: [44, 55, 41, 42, 22, 43, 21, 35, 56, 27, 43, 27]
            }, {
                name: 'This Week',
                data: [33, 21, 32, 37, 23, 32, 47, 31, 54, 32, 20, 38]
            }, {
                name: 'This Year',
                data: [30, 25, 36, 30, 45, 35, 64, 51, 59, 36, 39, 51]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'bar',
                    height: 360,
                    fontFamily: 'Poppins, sans-serif',
                    foreColor: '#8c9097',
                    stacked: true,
                    toolbar: {
                        show: false
                    },
                    zoom: {
                        enabled: true
                    },
                },
                grid: {
                    borderColor: '#90A4AE',
                    strokeDashArray: 2,
                },
                dataLabels: {
                    enabled: false,
                },
                responsive: [{
                    breakpoint: 480,
                    options: {
                        legend: {
                            position: 'bottom',
                            offsetX: -10,
                            offsetY: 0
                        }
                    }
                }],
                stroke: {
                    show: true,
                    width: [5, 5, 5],
                    curve: 'smooth',
                },
                plotOptions: {
                    bar: {
                        columnWidth: "10%",
                        horizontal: false,
                    },
                },
                legend: {
                    show: false,
                    position: 'right',
                    offsetY: 40
                },
                fill: {
                    opacity: 1
                },
                tooltip: {
                    enabled: true,
                    shared: true,
                    intersect: false,
                },
                colors: ['var(--primary-color)', 'rgb(243, 156, 18)', 'rgb(46, 204, 113)'],
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={360} />
            </div>

        );
    }
}

export class Apple_marketcap_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [{
                    x: new Date(1538778600000),
                    y: [6629.81, 6650.5, 6623.04, 6633.33]
                },
                {
                    x: new Date(1538780400000),
                    y: [6632.01, 6643.59, 6620, 6630.11]
                },
                {
                    x: new Date(1538782200000),
                    y: [6630.71, 6648.95, 6623.34, 6635.65]
                },
                {
                    x: new Date(1538784000000),
                    y: [6635.65, 6651, 6629.67, 6638.24]
                },
                {
                    x: new Date(1538785800000),
                    y: [6638.24, 6640, 6620, 6624.47]
                },
                {
                    x: new Date(1538787600000),
                    y: [6624.53, 6636.03, 6621.68, 6624.31]
                },
                {
                    x: new Date(1538789400000),
                    y: [6624.61, 6632.2, 6617, 6626.02]
                },
                {
                    x: new Date(1538791200000),
                    y: [6627, 6627.62, 6584.22, 6603.02]
                },
                {
                    x: new Date(1538793000000),
                    y: [6605, 6608.03, 6598.95, 6604.01]
                },
                {
                    x: new Date(1538794800000),
                    y: [6604.5, 6614.4, 6602.26, 6608.02]
                },
                {
                    x: new Date(1538796600000),
                    y: [6608.02, 6610.68, 6601.99, 6608.91]
                },
                {
                    x: new Date(1538798400000),
                    y: [6608.91, 6618.99, 6608.01, 6612]
                },
                {
                    x: new Date(1538800200000),
                    y: [6612, 6615.13, 6605.09, 6612]
                },
                {
                    x: new Date(1538802000000),
                    y: [6612, 6624.12, 6608.43, 6622.95]
                },
                {
                    x: new Date(1538803800000),
                    y: [6623.91, 6623.91, 6615, 6615.67]
                },
                {
                    x: new Date(1538805600000),
                    y: [6618.69, 6618.74, 6610, 6610.4]
                },
                {
                    x: new Date(1538807400000),
                    y: [6611, 6622.78, 6610.4, 6614.9]
                },
                {
                    x: new Date(1538809200000),
                    y: [6614.9, 6626.2, 6613.33, 6623.45]
                },
                {
                    x: new Date(1538811000000),
                    y: [6623.48, 6627, 6618.38, 6620.35]
                },
                {
                    x: new Date(1538812800000),
                    y: [6619.43, 6620.35, 6610.05, 6615.53]
                },
                {
                    x: new Date(1538814600000),
                    y: [6615.53, 6617.93, 6610, 6615.19]
                },
                {
                    x: new Date(1538816400000),
                    y: [6615.19, 6621.6, 6608.2, 6620]
                },
                {
                    x: new Date(1538818200000),
                    y: [6619.54, 6625.17, 6614.15, 6620]
                },
                {
                    x: new Date(1538820000000),
                    y: [6620.33, 6634.15, 6617.24, 6624.61]
                },
                {
                    x: new Date(1538821800000),
                    y: [6625.95, 6626, 6611.66, 6617.58]
                },
                {
                    x: new Date(1538823600000),
                    y: [6619, 6625.97, 6595.27, 6598.86]
                },
                {
                    x: new Date(1538825400000),
                    y: [6598.86, 6598.88, 6570, 6587.16]
                },
                {
                    x: new Date(1538827200000),
                    y: [6588.86, 6600, 6580, 6593.4]
                },
                {
                    x: new Date(1538829000000),
                    y: [6593.99, 6598.89, 6585, 6587.81]
                },
                {
                    x: new Date(1538830800000),
                    y: [6587.81, 6592.73, 6567.14, 6578]
                },
                {
                    x: new Date(1538832600000),
                    y: [6578.35, 6581.72, 6567.39, 6579]
                },
                {
                    x: new Date(1538834400000),
                    y: [6579.38, 6580.92, 6566.77, 6575.96]
                },
                {
                    x: new Date(1538836200000),
                    y: [6575.96, 6589, 6571.77, 6588.92]
                },
                {
                    x: new Date(1538838000000),
                    y: [6588.92, 6594, 6577.55, 6589.22]
                },
                {
                    x: new Date(1538839800000),
                    y: [6589.3, 6598.89, 6589.1, 6596.08]
                },
                {
                    x: new Date(1538841600000),
                    y: [6597.5, 6600, 6588.39, 6596.25]
                },
                {
                    x: new Date(1538843400000),
                    y: [6598.03, 6600, 6588.73, 6595.97]
                },
                {
                    x: new Date(1538845200000),
                    y: [6595.97, 6602.01, 6588.17, 6602]
                },
                {
                    x: new Date(1538847000000),
                    y: [6602, 6607, 6596.51, 6599.95]
                },
                {
                    x: new Date(1538848800000),
                    y: [6600.63, 6601.21, 6590.39, 6591.02]
                },
                {
                    x: new Date(1538850600000),
                    y: [6591.02, 6603.08, 6591, 6591]
                },
                {
                    x: new Date(1538852400000),
                    y: [6591, 6601.32, 6585, 6592]
                },
                {
                    x: new Date(1538854200000),
                    y: [6593.13, 6596.01, 6590, 6593.34]
                },
                {
                    x: new Date(1538856000000),
                    y: [6593.34, 6604.76, 6582.63, 6593.86]
                },
                {
                    x: new Date(1538857800000),
                    y: [6593.86, 6604.28, 6586.57, 6600.01]
                },
                {
                    x: new Date(1538859600000),
                    y: [6601.81, 6603.21, 6592.78, 6596.25]
                },
                {
                    x: new Date(1538861400000),
                    y: [6596.25, 6604.2, 6590, 6602.99]
                },
                {
                    x: new Date(1538863200000),
                    y: [6602.99, 6606, 6584.99, 6587.81]
                },
                {
                    x: new Date(1538865000000),
                    y: [6587.81, 6595, 6583.27, 6591.96]
                },
                {
                    x: new Date(1538866800000),
                    y: [6591.97, 6596.07, 6585, 6588.39]
                },
                {
                    x: new Date(1538868600000),
                    y: [6587.6, 6598.21, 6587.6, 6594.27]
                },
                {
                    x: new Date(1538870400000),
                    y: [6596.44, 6601, 6590, 6596.55]
                },
                {
                    x: new Date(1538872200000),
                    y: [6598.91, 6605, 6596.61, 6600.02]
                },
                {
                    x: new Date(1538874000000),
                    y: [6600.55, 6605, 6589.14, 6593.01]
                },
                {
                    x: new Date(1538875800000),
                    y: [6593.15, 6605, 6592, 6603.06]
                },
                {
                    x: new Date(1538877600000),
                    y: [6603.07, 6604.5, 6599.09, 6603.89]
                },
                {
                    x: new Date(1538879400000),
                    y: [6604.44, 6604.44, 6600, 6603.5]
                },
                {
                    x: new Date(1538881200000),
                    y: [6603.5, 6603.99, 6597.5, 6603.86]
                },
                {
                    x: new Date(1538883000000),
                    y: [6603.85, 6605, 6600, 6604.07]
                },
                {
                    x: new Date(1538884800000),
                    y: [6604.98, 6606, 6604.07, 6606]
                },
                ]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'candlestick',
                    height: 350,
                    toolbar: {
                        show: false,
                    }
                },
                plotOptions: {
                    candlestick: {
                        colors: {
                            upward: "var(--primary-color)",
                            downward: "rgb(69, 214, 91)"
                        },
                    },
                },
                title: {
                    align: 'left'
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                xaxis: {
                    type: 'datetime',
                    axisBorder: {
                        show: false,
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: false,
                        borderType: 'solid',
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                yaxis: {
                    // tooltip: {
                    //     enabled: true
                    // }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="p-3" options={this.state.options} series={this.state.series} type="candlestick" height={350} />
            </div>

        );
    }
}

export class Total_Investment_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                'name': 'Invested',
                data: [
                    [1327359600000, 30.95],
                    [1327446000000, 31.34],
                    [1327532400000, 31.18],
                    [1327618800000, 31.05],
                    [1327878000000, 31.00],
                    [1327964400000, 30.95],
                    [1328050800000, 31.24],
                    [1328137200000, 31.29],
                    [1328223600000, 31.85],
                    [1328482800000, 31.86],
                    [1328569200000, 32.28],
                    [1328655600000, 32.10],
                    [1328742000000, 32.65],
                    [1328828400000, 32.21],
                    [1329087600000, 32.35],
                    [1329174000000, 32.44],
                    [1329260400000, 32.46],
                    [1329346800000, 32.86],
                    [1329433200000, 32.75],
                    [1329778800000, 32.54],
                    [1329865200000, 32.33],
                    [1329951600000, 32.97],
                    [1330038000000, 33.41],
                    [1330297200000, 33.27],
                    [1330383600000, 33.27],
                    [1330470000000, 32.89],
                    [1330556400000, 33.10],
                    [1330642800000, 33.73],
                    [1330902000000, 33.22],
                    [1330988400000, 31.99],
                    [1331074800000, 32.41],
                    [1331161200000, 33.05],
                    [1331247600000, 33.64],
                    [1331506800000, 33.56],
                    [1331593200000, 34.22],
                    [1331679600000, 33.77],
                    [1331766000000, 34.17],
                    [1331852400000, 33.82],
                    [1332111600000, 34.51],
                    [1332198000000, 33.16],
                    [1332284400000, 33.56],
                    [1332370800000, 33.71],
                    [1332457200000, 33.81],
                    [1332712800000, 34.40],
                    [1332799200000, 34.63],
                    [1332885600000, 34.46],
                    [1332972000000, 34.48],
                    [1333058400000, 34.31],
                    [1333317600000, 34.70],
                    [1333404000000, 34.31],
                    [1333490400000, 33.46],
                    [1333576800000, 33.59],
                    [1333922400000, 33.22],
                    [1334008800000, 32.61],
                    [1334095200000, 33.01],
                    [1334181600000, 33.55],
                    [1334268000000, 33.18],
                    [1334527200000, 32.84],
                    [1334613600000, 33.84],
                    [1334700000000, 33.39],
                    [1334786400000, 32.91],
                    [1334872800000, 33.06],
                    [1335132000000, 32.62],
                    [1335218400000, 32.40],
                    [1335304800000, 33.13],
                    [1335391200000, 33.26],
                    [1335477600000, 33.58],
                    [1335736800000, 33.55],
                    [1335823200000, 33.77],
                    [1335909600000, 33.76],
                    [1335996000000, 33.32],
                    [1336082400000, 32.61],
                    [1336341600000, 32.52],
                    [1336428000000, 32.67],
                    [1336514400000, 32.52],
                    [1336600800000, 31.92],
                    [1336687200000, 32.20],
                    [1336946400000, 32.23],
                    [1337032800000, 32.33],
                    [1337119200000, 32.36],
                    [1337205600000, 32.01],
                    [1337292000000, 31.31],
                    [1337551200000, 32.01],
                    [1337637600000, 32.01],
                    [1337724000000, 32.18],
                    [1337810400000, 31.54],
                    [1337896800000, 31.60],
                    [1338242400000, 32.05],
                    [1338328800000, 31.29],
                    [1338415200000, 31.05],
                    [1338501600000, 29.82],
                    [1338760800000, 30.31],
                    [1338847200000, 30.70],
                    [1338933600000, 31.69],
                    [1339020000000, 31.32],
                    [1339106400000, 31.65],
                    [1339365600000, 31.13],
                    [1339452000000, 31.77],
                    [1339538400000, 31.79],
                    [1339624800000, 31.67],
                    [1339711200000, 32.39],
                    [1339970400000, 32.63],
                    [1340056800000, 32.89],
                    [1340143200000, 31.99],
                    [1340229600000, 31.23],
                    [1340316000000, 31.57],
                    [1340575200000, 30.84],
                    [1340661600000, 31.07],
                    [1340748000000, 31.41],
                    [1340834400000, 31.17],
                    [1340920800000, 32.37],
                    [1341180000000, 32.19],
                    [1341266400000, 32.51],
                    [1341439200000, 32.53],
                    [1341525600000, 31.37],
                    [1341784800000, 30.43],
                    [1341871200000, 30.44],
                    [1341957600000, 30.20],
                    [1342044000000, 30.14],
                    [1342130400000, 30.65],
                    [1342389600000, 30.40],
                    [1342476000000, 30.65],
                    [1342562400000, 31.43],
                    [1342648800000, 31.89],
                    [1342735200000, 31.38],
                    [1342994400000, 30.64],
                    [1343080800000, 30.02],
                    [1343167200000, 30.33],
                    [1343253600000, 30.95],
                    [1343340000000, 31.89],
                    [1343599200000, 31.01],
                    [1343685600000, 30.88],
                    [1343772000000, 30.69],
                    [1343858400000, 30.58],
                    [1343944800000, 32.02],
                    [1344204000000, 32.14],
                    [1344290400000, 32.37],
                    [1344376800000, 32.51],
                    [1344463200000, 32.65],
                    [1344549600000, 32.64],
                    [1344808800000, 32.27],
                    [1344895200000, 32.10],
                    [1344981600000, 32.91],
                    [1345068000000, 33.65],
                    [1345154400000, 33.80],
                    [1345413600000, 33.92],
                    [1345500000000, 33.75],
                    [1345586400000, 33.84],
                    [1345672800000, 33.50],
                    [1345759200000, 32.26],
                    [1346018400000, 32.32],
                    [1346104800000, 32.06],
                    [1346191200000, 31.96],
                    [1346277600000, 31.46],
                    [1346364000000, 31.27],
                    [1346709600000, 31.43],
                    [1346796000000, 32.26],
                    [1346882400000, 32.79],
                    [1346968800000, 32.46],
                    [1347228000000, 32.13],
                    [1347314400000, 32.43],
                    [1347400800000, 32.42],
                    [1347487200000, 32.81],
                    [1347573600000, 33.34],
                    [1347832800000, 33.41],
                    [1347919200000, 32.57],
                    [1348005600000, 33.12],
                    [1348092000000, 34.53],
                    [1348178400000, 33.83],
                    [1348437600000, 33.41],
                    [1348524000000, 32.90],
                    [1348610400000, 32.53],
                    [1348696800000, 32.80],
                    [1348783200000, 32.44],
                    [1349042400000, 32.62],
                    [1349128800000, 32.57],
                    [1349215200000, 32.60],
                    [1349301600000, 32.68],
                    [1349388000000, 32.47],
                    [1349647200000, 32.23],
                    [1349733600000, 31.68],
                    [1349820000000, 31.51],
                    [1349906400000, 31.78],
                    [1349992800000, 31.94],
                    [1350252000000, 32.33],
                    [1350338400000, 33.24],
                    [1350424800000, 33.44],
                    [1350511200000, 33.48],
                    [1350597600000, 33.24],
                    [1350856800000, 33.49],
                    [1350943200000, 33.31],
                    [1351029600000, 33.36],
                    [1351116000000, 33.40],
                    [1351202400000, 34.01],
                    [1351638000000, 34.02],
                    [1351724400000, 34.36],
                    [1351810800000, 34.39],
                    [1352070000000, 34.24],
                    [1352156400000, 34.39],
                    [1352242800000, 33.47],
                    [1352329200000, 32.98],
                    [1352415600000, 32.90],
                    [1352674800000, 32.70],
                    [1352761200000, 32.54],
                    [1352847600000, 32.23],
                    [1352934000000, 32.64],
                    [1353020400000, 32.65],
                    [1353279600000, 32.92],
                    [1353366000000, 32.64],
                    [1353452400000, 32.84],
                    [1353625200000, 33.40],
                    [1353884400000, 33.30],
                    [1353970800000, 33.18],
                    [1354057200000, 33.88],
                    [1354143600000, 34.09],
                    [1354230000000, 34.61],
                    [1354489200000, 34.70],
                    [1354575600000, 35.30],
                    [1354662000000, 35.40],
                    [1354748400000, 35.14],
                    [1354834800000, 35.48],
                    [1355094000000, 35.75],
                    [1355180400000, 35.54],
                    [1355266800000, 35.96],
                    [1355353200000, 35.53],
                    [1355439600000, 37.56],
                    [1355698800000, 37.42],
                    [1355785200000, 37.49],
                    [1355871600000, 38.09],
                    [1355958000000, 37.87],
                    [1356044400000, 37.71],
                    [1356303600000, 37.53],
                    [1356476400000, 37.55],
                    [1356562800000, 37.30],
                    [1356649200000, 36.90],
                    [1356908400000, 37.68],
                    [1357081200000, 38.34],
                    [1357167600000, 37.75],
                    [1357254000000, 38.13],
                    [1357513200000, 37.94],
                    [1357599600000, 38.14],
                    [1357686000000, 38.66],
                    [1357772400000, 38.62],
                    [1357858800000, 38.09],
                    [1358118000000, 38.16],
                    [1358204400000, 38.15],
                    [1358290800000, 37.88],
                    [1358377200000, 37.73],
                    [1358463600000, 37.98],
                    [1358809200000, 37.95],
                    [1358895600000, 38.25],
                    [1358982000000, 38.10],
                    [1359068400000, 38.32],
                    [1359327600000, 38.24],
                    [1359414000000, 38.52],
                    [1359500400000, 37.94],
                    [1359586800000, 37.83],
                    [1359673200000, 38.34],
                    [1359932400000, 38.10],
                    [1360018800000, 38.51],
                    [1360105200000, 38.40],
                    [1360191600000, 38.07],
                    [1360278000000, 39.12],
                    [1360537200000, 38.64],
                    [1360623600000, 38.89],
                    [1360710000000, 38.81],
                    [1360796400000, 38.61],
                    [1360882800000, 38.63],
                    [1361228400000, 38.99],
                    [1361314800000, 38.77],
                    [1361401200000, 38.34],
                    [1361487600000, 38.55],
                    [1361746800000, 38.11],
                    [1361833200000, 38.59],
                    [1361919600000, 39.60],
                ]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    id: 'area-datetime',
                    fontFamily: 'Poppins, Arial, sans-serif',
                    type: 'line',
                    height: 370,
                    zoom: {
                        autoScaleYaxis: true
                    },
                    toolbar: {
                        show: false
                    }
                },
                grid: {
                    borderColor: '#f3f3f3',
                    strokeDashArray: 3
                },
                dataLabels: {
                    enabled: false
                },
                markers: {
                    size: 0,
                },
                xaxis: {
                    type: 'datetime',
                    min: new Date('01 Mar 2012').getTime(),
                    tickAmount: 6,
                },
                tooltip: {
                    x: {
                        format: 'dd MMM yyyy'
                    }
                },
                colors: ["var(--primary-color)"],
                stroke: {
                    width: [1],
                    curve: ['stepline']
                },
                fill: {
                    type: 'solid',
                    gradient: {
                        shadeIntensity: 1,
                        opacityFrom: 0.5,
                        opacityTo: 0.7,
                        stops: [0, 100]
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={370} />
            </div>

        );
    }
}

export class Apple_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 45, 54, 38, 56, 24, 65, 27, 93, 53, 61, 27, 54, 43, 19, 46, 31, 37, 39, 62, 51, 35, 41, 35]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 30,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['var(--primary-color)'],
            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={30} width={120} />
            </div>

        );
    }
}

export class Nvidia_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 45, 54, 38, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46, 56, 24, 65, 31, 37, 39, 62, 51]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 30,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(69, 214, 91)'],
            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={30} width={120} />
            </div>

        );
    }
}

export class Amazon_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 45, 54, 38, 56, 24, 65, 31, 53, 61, 27, 54, 43, 19, 46, 37, 39, 62, 51, 35, 41, 35, 27, 93]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 30,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(52, 152, 219)'],
            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={30} width={120} />
            </div>

        );
    }
}

export class Microsoft_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 35, 41, 35, 27, 93, 53, 61, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 27, 54, 43, 19, 46]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 30,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                colors: ['rgb(46, 204, 113)'],

            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={30} width={120} />
            </div>

        );
    }
}

export class Total_Invested_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [20, 14, 19, 10, 23, 20, 22, 9, 12]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 100,
                    sparkline: {
                        enabled: true
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                fill: {
                    type: 'solid'
                },

                yaxis: {
                    min: 0,
                    show: false,
                    axisBorder: {
                        show: false
                    },
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                tooltip: {
                    enabled: false,
                },
                colors: ["var(--primary-color)"],

            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={100} />
            </div>

        );
    }
}

export class Portfolio_Value_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [20, 14, 19, 10, 23, 20, 22, 9, 12]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 100,
                    sparkline: {
                        enabled: true
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                fill: {
                    type: 'dolif'
                },
                yaxis: {
                    min: 0,
                    show: false,
                    axisBorder: {
                        show: false
                    },
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                tooltip: {
                    enabled: false,
                },
                colors: ["rgb(243, 156, 18)"],
            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={100} />
            </div>

        );
    }
}

export class Returns_rate_Stock extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [20, 14, 19, 10, 23, 20, 22, 9, 12]
            }],
            options: {
                chart: {
                    type: 'line',
                    height: 40,
                    width: 100,
                    sparkline: {
                        enabled: true
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                fill: {
                    type: 'solid'
                },

                yaxis: {
                    min: 0,
                    axisBorder: {
                        show: false,
                    },
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                tooltip: {
                    enabled: false,
                },
                colors: ["rgb(46, 204, 113)"],
            }

        };
    }

    render() {
        return (
            <div id='charts'>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={100} />
            </div>

        );
    }
}

const generateDayWiseTimeSeries1 = function (baseval, count, yrange) {
    let i = 0;
    const series = [];
    while (i < count) {
        const x = baseval;
        const y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
        series.push([x, y]);
        baseval += 86400000;
        i++;
    }
    return series;
};
export class Total_Revenue_Personal extends Component {
    constructor(props) {
        super(props);

        this.state = {

            series: [
                {
                    name: 'Income',
                    data: generateDayWiseTimeSeries1(new Date('11 Feb 2017 GMT').getTime(), 20, {
                        min: 10,
                        max: 60
                    })
                },
                {
                    name: 'Expenses',
                    data: generateDayWiseTimeSeries1(new Date('11 Feb 2017 GMT').getTime(), 20, {
                        min: 10,
                        max: 20
                    })
                }
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "area",
                    fontFamily: "Poppins, Arial, sans-serif",
                    foreColor: "#8c9097",
                    height: 260,
                    zoom: {
                        autoScaleYaxis: true,
                    },
                    toolbar: {
                        show: false,
                    },
                    stacked: true,
                },
                grid: {
                    borderColor: "#edeef1",
                    strokeDashArray: 2,
                },
                colors: ["var(--primary-color)", "rgb(69, 214, 91)"],
                dataLabels: {
                    enabled: false,
                },
                markers: {
                    size: 0,
                    // style: "hollow",
                },
                stroke: {
                    width: 1,
                    curve: "smooth",
                },
                fill: {
                    type: "gradient",
                    gradient: {
                        opacityFrom: 0.5,
                        opacityTo: 0.3,
                        colorStops: [
                            [
                                {
                                    offset: 0,
                                    color: "var(--primary02)",
                                    opacity: 50
                                },
                                {
                                    offset: 75,
                                    color: "var(--primary02)",
                                    opacity: 0.1
                                },
                                {
                                    offset: 100,
                                    color: 'transparent',
                                    opacity: 0.1
                                }
                            ],
                            [
                                {
                                    offset: 0,
                                    color: 'rgba(69, 214, 91, 0.2)',
                                    opacity: 1
                                },
                                {
                                    offset: 75,
                                    color: 'rgba(69, 214, 91, 0.2)',
                                    opacity: 0.1
                                },
                                {
                                    offset: 100,
                                    color: 'transparent',
                                    opacity: 1
                                }
                            ]
                        ]
                    }
                },
                legend: {
                    show: true,
                    position: "top",
                    horizontalAlign: "right",
                    offsetX: 0,
                    offsetY: 8,
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                xaxis: {
                    type: "datetime",
                    tickAmount: 6,
                    axisBorder: {
                        show: false,
                    },
                    crosshairs: {
                        show: false,
                    },
                    axisTicks: {
                        show: false,
                    },
                    labels: {
                        style: {
                            fontSize: "10px",
                        },
                    },
                    tooltip: {
                        enabled: false,
                    },
                },
                yaxis: {
                    labels: {
                        style: {
                            fontSize: "10px",
                        },
                    },
                },
                tooltip: {
                    enabled: true,
                    shared: true,
                    intersect: false,
                },
            },

        };
    }

    render() {
        return (
            <div id="chart-months">
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={260} />
            </div>
        );
    }
}

export class Premium_recruiter_Personal extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Revenue",
                    data: [44, 55, 41, 42, 22, 43, 21, 35, 56, 27, 43, 27],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 40,
                    type: "area",
                    fontFamily: "Poppins, sans-serif",
                    foreColor: "#8c9097",
                    toolbar: {
                        show: false,
                    },
                    sparkline: {
                        enabled: true,
                    },
                },
                grid: {
                    borderColor: "#edeef1",
                    strokeDashArray: 2,
                },
                dataLabels: {
                    enabled: false,
                },
                stroke: {
                    width: 1,
                    curve: ["smooth"],
                },
                fill: {
                    opacity: 0.38,
                },
                yaxis: {
                    show: false,
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                    axisTicks: {
                        show: false,
                    },
                    labels: {
                        style: {
                            fontSize: "10px",
                        },
                    },
                    tooltip: {
                        enabled: false,
                    },
                },
                legend: {
                    show: false,
                },
                labels: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                ],
                markers: {
                    size: 0,
                },
                tooltip: {
                    enabled: false,
                },
                colors: ["#ffffff"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="area" height={40} />
            </div>

        );
    }
}

export class Subcription_Personal extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [14, 23, 21],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "polarArea",
                    height: 200,
                    width: 200,
                    fontFamily: "Poppins, sans-serif",
                    foreColor: "#8c9097",
                    sparkline: {
                        enabled: true,
                    }
                },
                grid: {
                    borderColor: "#edeef1",
                    strokeDashArray: 2,
                },
                stroke: {
                    colors: ["#fff"],
                },
                colors: ['var(--primary08)', 'rgba(69, 214, 91, 0.8)', 'rgba(52, 152, 219, 0.8)'],
                legend: {
                    show: false,
                },
                fill: {
                    opacity: 0.9,
                },
                labels: ['Starter', 'Pro', 'Premium'],
                responsive: [
                    {
                        breakpoint: 480,
                        options: {
                            chart: {
                                width: 200,
                            },
                        },
                    },
                ],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="d-flex justify-content-xxl-end justify-content-center polar-area-chart" options={this.state.options} series={this.state.series} type="polarArea" height={200} width={200} />
            </div>

        );
    }
}

export class Invoice_status extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [1754, 1234, 878, 270],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 300,
                    type: 'donut',
                },
                dataLabels: {
                    enabled: false,
                },
                labels: ["Total Invoices", "Paid Invoices", "Pending Invoices", "Overdue Invoices"],
                legend: {
                    show: true,
                    position: "bottom",
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'round',
                    width: 0,
                    dashArray: 0,
                },
                plotOptions: {
                    pie: {
                        expandOnClick: false,
                        donut: {
                            size: '97%',
                            background: 'transparent',
                            labels: {
                                show: true,
                                name: {
                                    show: true,
                                    fontSize: '20px',
                                    color: '#495057',
                                    offsetY: -4
                                },
                                value: {
                                    show: true,
                                    fontSize: '18px',
                                    color: undefined,
                                    offsetY: 8,
                                    formatter: function (val) {
                                        return val + "%"
                                    }
                                },
                                total: {
                                    show: true,
                                    showAlways: true,
                                    label: 'Total',
                                    fontSize: '22px',
                                    fontWeight: 600,
                                    color: '#495057',
                                }

                            }
                        }
                    }
                },
                colors: ["rgba(185, 78, 237, 1)", "rgba(83, 209, 255, 1)", "rgba(69, 214, 91, 1)", "rgba(255, 203, 83, 1)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="donut" height={300} />
            </div>

        );
    }
}

export class Tasks_Statistics extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [1754, 1234, 878, 270],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 300,
                    type: 'donut',
                },
                dataLabels: {
                    enabled: false,
                },
                labels: ["New Tasks", "Completed Tasks", "Pending Tasks", "Inprogress Tasks"],
                legend: {
                    show: true,
                    position: "bottom",
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'round',
                    width: 0,
                    dashArray: 0,
                },
                plotOptions: {
                    pie: {
                        expandOnClick: false,
                        donut: {
                            size: '97%',
                            background: 'transparent',
                            labels: {
                                show: true,
                                name: {
                                    show: true,
                                    fontSize: '20px',
                                    color: '#495057',
                                    offsetY: -4
                                },
                                value: {
                                    show: true,
                                    fontSize: '18px',
                                    color: undefined,
                                    offsetY: 8,
                                    formatter: function (val) {
                                        return val + "%"
                                    }
                                },
                                total: {
                                    show: true,
                                    showAlways: true,
                                    label: 'Total',
                                    fontSize: '22px',
                                    fontWeight: 600,
                                    color: '#495057',
                                }

                            }
                        }
                    }
                },
                colors: ["rgba(185, 78, 237, 1)", "rgba(83, 209, 255, 1)", "rgba(69, 214, 91, 1)", "rgba(255, 203, 83, 1)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="donut" height={300} />
            </div>

        );
    }
}

export class Transactions_Statistics extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [1754, 1234, 878, 270],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 300,
                    type: 'donut',
                },
                dataLabels: {
                    enabled: false,
                },
                labels: ["New Transactions", "Completed Transactions", "Pending Transactions", "Inprogress Transactions"],
                legend: {
                    show: true,
                    position: "bottom",
                    markers: {
                        width: 5,
                        height: 5,
                        strokeWidth: 0,
                        strokeColor: '#fff',
                        fillColors: undefined,
                        radius: 12,
                        customHTML: undefined,
                        onClick: undefined,
                        offsetX: 0,
                        offsetY: 0
                    },
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'round',
                    width: 0,
                    dashArray: 0,
                },
                plotOptions: {
                    pie: {
                        expandOnClick: false,
                        donut: {
                            size: '97%',
                            background: 'transparent',
                            labels: {
                                show: true,
                                name: {
                                    show: true,
                                    fontSize: '20px',
                                    color: '#495057',
                                    offsetY: -4
                                },
                                value: {
                                    show: true,
                                    fontSize: '18px',
                                    color: undefined,
                                    offsetY: 8,
                                    formatter: function (val) {
                                        return val + "%"
                                    }
                                },
                                total: {
                                    show: true,
                                    showAlways: true,
                                    label: 'Total',
                                    fontSize: '22px',
                                    fontWeight: 600,
                                    color: '#495057',
                                }

                            }
                        }
                    }
                },
                colors: ["rgba(185, 78, 237, 1)", "rgba(83, 209, 255, 1)", "rgba(69, 214, 91, 1)", "rgba(255, 203, 83, 1)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="donut" height={300} />
            </div>

        );
    }
}

export class BTC_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(185, 78, 237,0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class ETH_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(106, 78, 237,0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class DASH_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(10, 145, 81,0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class LTC_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                },

                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(227, 192, 11, 0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class XRS_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                },

                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(252, 108, 133, 0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class GLM_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                },

                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(69, 214, 91, 0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class Monero_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                },

                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(237, 78, 131, 0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class EOS_Currency_Chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [54, 38, 56, 35, 65, 43, 53, 45, 62, 80, 35, 48],
                },
            ],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 60,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 1,
                        color: "#fff",
                        opacity: 0.05,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                },


                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                colors: ["rgba(70, 178, 201, 0.5)"],
                tooltip: {
                    enabled: false,
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="w-100" options={this.state.options} series={this.state.series} type="line" height={60} />
            </div>

        );
    }
}

export class Buy_sell_statistics extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: "Buy",
                data: [20, 38, 38, 72, 55, 63, 43, 76, 55, 80, 40, 80],
            }, {
                name: "Sell",
                data: [85, 65, 75, 38, 85, 35, 62, 40, 40, 64, 50, 89]
            }],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 300,
                    type: 'bar',
                    zoom: {
                        enabled: false
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: "15%",
                        borderRadius: 2
                    }
                },
                dataLabels: {
                    enabled: false
                },
                legend: {
                    position: "top",
                    horizontalAlign: "center",
                    offsetX: -15,
                    fontWeight: "bold",
                },
                stroke: {
                    curve: 'smooth',
                    width: [1, 1],
                },
                grid: {
                    borderColor: '#f1f1f1',
                    strokeDashArray: 3
                },
                colors: ["rgb(185, 78, 237)", "rgba(69, 214, 91, 1)"],
                yaxis: {
                    title: {
                        text: 'Statistics',
                        style: {
                            color: '#adb5be',
                            fontSize: '14px',
                            fontFamily: 'poppins, sans-serif',
                            fontWeight: 600,
                            cssClass: 'apexcharts-yaxis-label',
                        },
                    },
                },
                xaxis: {
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    axisBorder: {
                        show: true,
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: true,
                        borderType: 'solid',
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0
                    },
                    labels: {
                        rotate: -90
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="px-3" options={this.state.options} series={this.state.series} type="bar" height={300} />
            </div>

        );
    }
}

export class Bitcoin_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46]
            }],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                colors: ['rgb(10, 145, 81)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Etherium_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46]
            }],

            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                colors: ['rgb(10, 145, 81)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Dashcoin_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Value',
                data: [0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'line',
                    height: 40,
                    width: 120,
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: '#000',
                        opacity: 0.1
                    }
                },
                stroke: {
                    show: true,
                    curve: 'smooth',
                    lineCap: 'butt',
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },

                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    min: 0,
                    show: false
                },
                xaxis: {
                    axisBorder: {
                        show: false
                    },
                },
                colors: ['rgb(237, 78, 131)'],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={120} />
            </div>

        );
    }
}

export class Btc_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53,
                        61, 27, 54, 43, 19, 46, 0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51,
                        35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46, 0, 45, 54, 38, 56, 24,
                        65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19,
                        46,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 30,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                tooltip: {
                    enabled: false,
                },
                colors: ["rgb(237, 78, 131)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={30} width={120} />
            </div>

        );
    }
}

export class Eth_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Value",
                    data: [
                        0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53,
                        61, 27, 54, 43, 19, 46, 0, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51,
                        35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46, 0, 45, 54, 38, 56, 24,
                        65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19,
                        46,
                    ],
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: "line",
                    height: 30,
                    width: 120,
                    sparkline: {
                        enabled: true,
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 0,
                        left: 0,
                        blur: 3,
                        color: "#000",
                        opacity: 0.1,
                    },
                },
                stroke: {
                    show: true,
                    curve: "smooth",
                    lineCap: "butt",
                    colors: undefined,
                    width: 1,
                    dashArray: 0,
                },
                yaxis: {
                    axisBorder: {
                        show: false,
                    },
                    min: 0,
                    show: false,
                },
                xaxis: {
                    axisBorder: {
                        show: false,
                    },
                },
                tooltip: {
                    enabled: false,
                },
                colors: ["rgb(10, 145, 81)"],
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={30} width={120} />
            </div>

        );
    }
}

export class Revenue_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [10, 30, 25, 40, 10, 25, 40, 10, 20, 5]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        color: '#5e76a6',
                        opacity: 0.3
                    },
                    type: 'line',
                    height: 40,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ['rgb(185, 78, 237)'],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },

            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={100} />
            </div>

        );
    }
}

export class Net_profit extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [10, 30, 20, 40, 10, 15, 40, 30, 3, 30]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        color: '#5e76a6',
                        opacity: 0.3
                    },
                    type: 'line',
                    height: 40,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ['rgb(70, 178, 201)'],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={100} />
            </div>

        );
    }
}

export class Orders extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [10, 30, 20, 40, 10, 15, 40, 30, 3, 30]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        color: '#5e76a6',
                        opacity: 0.3
                    },
                    type: 'line',
                    height: 40,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ['rgb(237, 78, 131)'],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={40} width={100} />
            </div>

        );
    }
}

export class Budget_chart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Net Profit',
                data: [34, 55, 47, 36, 41, 48, 63]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    type: 'bar',
                    height: 150,
                    toolbar: {
                        show: false
                    },
                },
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: '25%',
                        borderRadius: 5,
                    },
                },
                grid: {
                    show: false,
                    borderColor: '#000000',
                },
                dataLabels: {
                    enabled: false
                },
                colors: ["#cfc7ed"],
                stroke: {
                    show: true,
                    width: 0,
                    colors: ['transparent']
                },
                xaxis: {
                    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    crosshairs: {
                        show: false,
                    },
                    labels: {
                        show: true,
                        style: {
                            colors: "#8c9097",
                            fontSize: '11px',
                            fontWeight: 600,
                            cssClass: 'apexcharts-xaxis-label',
                        },
                    }
                },
                yaxis: {
                    title: {
                        style: {
                            color: "#8c9097",
                        }
                    },

                    labels: {
                        show: false,
                        style: {
                            colors: "#8c9097",
                            fontSize: '11px',
                            fontWeight: 600,
                            cssClass: 'apexcharts-xaxis-label',
                        },
                    }
                },
                fill: {
                    opacity: 1
                },
                tooltip: {
                    y: {
                        formatter: function (val) {
                            return "$ " + val + " thousands"
                        }
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart className="budget-chart" options={this.state.options} series={this.state.series} type="bar" height={150} />
            </div>

        );
    }
}

export class Sales_Statistics extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [15, 13, 5, 18, 23, 20, 15, 13, 13, 18, 13, 13, 5, 10, 18, 18, 10, 15, 13, 20, 18, 27],
                    type: 'line',
                },
                {
                    data: [5, 13, 20, 10, 5, 20, 25, 20, 10, 24, 18, 20, 15, 5, 3, 4, 10, 5, 10, 8, 5, 4],
                    type: 'bar',
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 380,
                    zoom: {
                        enabled: false
                    },
                    marginTop: 50,
                },
                dataLabels: {
                    enabled: false,
                },
                plotOptions: {
                    bar: {
                        borderRadius: 2,
                        dataLabels: {
                        },
                        columnWidth: '10%'
                    }
                },
                colors: [
                    'rgb(69, 214, 91)',
                    "rgba(185, 78, 237, 1)"
                ],
                stroke: {
                    curve: ['smooth', 'stepline'],
                    width: [1, 0],
                    dashArray: [0, 0],
                },
                grid: {
                    borderColor: '#f3f3f3',
                    strokeDashArray: 3
                },
                xaxis: {
                    categories: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22'],
                    labels: {
                        show: true,
                        style: {
                            colors: "#8c9097",
                            fontSize: '11px',
                            fontWeight: 600,
                            cssClass: 'apexcharts-xaxis-label',
                        },
                    }
                },
                yaxis: {
                    labels: {
                        show: true,
                        style: {
                            colors: "#8c9097",
                            fontSize: '11px',
                            fontWeight: 600,
                            cssClass: 'apexcharts-yaxis-label',
                        },
                    }
                }
            }
        };
    };

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={380} />
            </div>

        );
    }
}

export class BtcCoin extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [34, 55, 41, 67, 22, 43, 21]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        opacity: 0.2
                    },
                    type: 'line',
                    height: 20,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ["#47bbed"],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.9,
                        opacityTo: 0.9,
                        stops: [0, 98],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={100} />
            </div>

        );
    }
}

export class EthCoin extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [34, 55, 41, 47, 32, 53, 31]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        opacity: 0.2
                    },
                    type: 'line',
                    height: 20,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ["#28D193"],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.9,
                        opacityTo: 0.9,
                        stops: [0, 98],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={100} />
            </div>

        );
    }
}

export class DshCoin extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [31, 53, 32, 47, 41, 55, 44]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        opacity: 0.2
                    },
                    type: 'line',
                    height: 20,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ["#FF534D"],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.9,
                        opacityTo: 0.9,
                        stops: [0, 98],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={100} />
            </div>

        );
    }
}

export class GlmCoin extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    data: [21, 43, 22, 45, 35, 55, 34]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    sparkline: {
                        enabled: true
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 3,
                        blur: 3,
                        opacity: 0.2
                    },
                    type: 'line',
                    height: 20,
                    width: 100
                },
                tooltip: {
                    x: {
                        show: false
                    },
                    y: {
                        title: {
                            formatter: function (_seriesName) {
                                return ''
                            }
                        }
                    },
                    marker: {
                        show: false
                    }
                },
                colors: ["#FFBE14"],
                stroke: {
                    width: [1],
                    curve: ['smooth'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                fill: {
                    type: 'gradient',
                    gradient: {
                        opacityFrom: 0.9,
                        opacityTo: 0.9,
                        stops: [0, 98],
                    }
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={20} width={100} />
            </div>

        );
    }
}

export class Total_Revenue extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: "Revenue",
                data: [55, 55, 52, 52, 55, 55, 58, 58, 53, 53, 55, 55]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 170,
                    type: "line",
                    sparkline: {
                        enabled: true
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    width: [1],
                    show: true,
                    curve: ['stepline'],
                },
                xaxis: {
                    crosshairs: {
                        show: false,
                    }
                },
                legend: {
                    show: false
                },
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                markers: {
                    size: 0
                },
                colors: ["#FFBE14"],
                fill: {
                    type: 'solid',
                },
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={170} />
            </div>

        );
    }
}

export class Views extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                name: 'Job Applied',
                type: 'line',
                data: [25, 50, 30, 55, 20, 45, 30]
            }, {
                name: 'Job Viewed',
                type: 'bar',
                data: [35, 25, 40, 30, 45, 35, 60]
            }],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 348,
                    type: 'line',
                    stacked: false,
                    toolbar: {
                        show: false
                    },
                },
                colors: ["rgba(185, 78, 237, 1)", "rgba(185, 78, 237, 0.1)"],
                grid: {
                    borderColor: '#e9edf4',
                    padding: {
                        top: 10,
                        right: 0,
                        bottom: 0,
                        left: 0
                    },
                },
                stroke: {
                    width: [2, 0],
                    curve: 'smooth',
                    dashArray: [0, 4]
                },
                labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                markers: {
                    size: 4,
                    hover: {
                        size: 5
                    }
                },
                fill: {
                    opacity: [0.85, 0.25],
                    gradient: {
                        inverseColors: false,
                        shadeIntensity: 1,
                        shade: 'light',
                        type: "vertical",
                        opacityFrom: 0.85,
                        opacityTo: 0.55,
                        stops: [0, 100, 100, 100]
                    }
                },
                legend: {
                    show: true,
                    position: 'top',
                    fontFamily: 'Inter, sans-serif',
                    markers: {
                        width: 10,
                        height: 10,
                    }
                },
                xaxis: {
                    axisBorder: {
                        show: true,
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0,
                    },
                    axisTicks: {
                        show: true,
                        borderType: 'solid',
                        color: 'rgba(119, 119, 142, 0.05)',
                        offsetX: 0,
                        offsetY: 0
                    },
                    labels: {
                        rotate: -90
                    }
                },
                yaxis: {
                    title: {
                        style: {
                            color: '#adb5be',
                            fontSize: '14px',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 600
                        },
                    },
                    labels: {
                        formatter: function (y) {
                            return y.toFixed(0) + "";
                        }
                    }
                },
                tooltip: {
                    shared: true,
                    intersect: false,
                    y: {
                        formatter: function (y) {
                            if (typeof y !== "undefined") {
                                return y.toFixed(0) + " points";
                            }
                            return y;

                        }
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={348} />
            </div>

        );
    }
}

export class SessionsByDevice extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [
                {
                    name: "Tablet",
                    data: [[10, 35, 80]]
                },
                {
                    name: "Mobile",
                    data: [[22, 10, 80]]
                },
                {
                    name: "Desktop",
                    data: [[25, 25, 150]]
                },
            ],
            options: {
                chart: {
                    events: {
                        mounted: (chart) => {
                            chart.windowResizeHandler();
                        }
                    },
                    height: 350,
                    type: "bubble",
                    toolbar: {
                        show: false
                    }
                },
                grid: {
                    borderColor: '#f3f3f3',
                    strokeDashArray: 3
                },
                colors: ["rgb(185, 78, 237)", "rgb(70, 178, 201)", "rgb(237, 78, 131)"],
                dataLabels: {
                    enabled: false
                },
                legend: {
                    show: true,
                    fontSize: '13px',
                    labels: {
                        colors: '#959595',
                    },
                    markers: {
                        width: 10,
                        height: 10,
                    },
                },
                xaxis: {
                    min: 0,
                    max: 50,
                    labels: {
                        show: false,
                    },
                    axisBorder: {
                        show: false,
                    },
                },
                yaxis: {
                    max: 50,
                    labels: {
                        show: false,
                    },
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bubble" height={350} />
            </div>

        );
    }
}

export class Report extends Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [{
                data: [17, 22, 37, 47, 39, 28, 14],
                name: 'Revenue',
            }],
            options: {
                chart: {
                    type: 'bar',
                    height: 235,
                    toolbar: {
                        show: false
                    },
                    dropShadow: {
                        enabled: true,
                        enabledOnSeries: undefined,
                        top: 6,
                        left: 6,
                        blur: 3,
                        color: '#000',
                        opacity: 0.05
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: '35%',
                        borderRadius: 4,
                        horizontal: false,
                        colors: {
                            ranges: [{
                                from: 41,
                                to: Infinity,
                                color: "rgb(185, 78, 237)"
                            },
                            {
                                from: 0,
                                to: 40,
                                color: "rgba(185, 78, 237, 0.2)"
                            }]
                        },
                    }
                },
                dataLabels: {
                    enabled: false
                },
                grid: {
                    show: false,
                    borderColor: 'transparent',
                    padding: {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0
                    },
                    yaxis: {
                        lines: {
                            show: false
                        }
                    },
                },
                xaxis: {
                    categories: ['Mon', 'Tues', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    axisBorder: {
                        show: false
                    },
                    axisTicks: {
                        show: false
                    },
                    labels: {
                        rotate: -90,
                        style: {
                            fontFamily: 'Inter, sans-serif',
                        },
                    }
                },
                yaxis: {
                    axisBorder: {
                        show: false
                    },
                    axisTicks: {
                        show: false
                    },
                    labels: {
                        show: false
                    }
                }
            }

        };
    }

    render() {
        return (
            <div>
                <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={235} />
            </div>

        );
    }
}

//Echart functionalities

// BasicLine Chart
export function Basicechart() {
    const option = {
        grid: {
            left: "0%",
            right: "0%",
            bottom: "0%",
            top: "10%",
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                },
                splitLine: {
                    lineStyle: {
                        color: "rgba(142, 156, 173,0.1)"
                    }
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                data: [150, 230, 224, 218, 135, 147, 260],
                type: 'line'
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}

// SmoothedLine Chart
export function Smoothedechart() {
    const option = {
        grid: {
            left: "0%",
            right: "0%",
            bottom: "0%",
            top: "10%",
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                data: [820, 932, 901, 934, 1290, 1330, 1320],
                type: 'line',
                smooth: true
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}
// Basicarea Chart
export function Basicareaechart() {
    const option = {
        grid: {
            left: "0%",
            right: "0%",
            bottom: "0%",
            top: "10%",
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                data: [820, 932, 901, 934, 1290, 1330, 1320],
                type: 'line',
                areaStyle: {}
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}
// Stackedline Chart
export function Stackedline() {
    const option = {
        grid: {
            left: "0%",
            right: "0%",
            bottom: "0%",
            top: "10%",
            containLabel: true
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
            textStyle: {
                color: '#777'
            }
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                name: 'Email',
                type: 'line',
                stack: 'Total',
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Union Ads',
                type: 'line',
                stack: 'Total',
                data: [220, 182, 191, 234, 290, 330, 310]
            },
            {
                name: 'Video Ads',
                type: 'line',
                stack: 'Total',
                data: [150, 232, 201, 154, 190, 330, 410]
            },
            {
                name: 'Direct',
                type: 'line',
                stack: 'Total',
                data: [320, 332, 301, 334, 390, 330, 320]
            },
            {
                name: 'Search Engine',
                type: 'line',
                stack: 'Total',
                data: [820, 932, 901, 934, 1290, 1330, 1320]
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#49b6f5", "#e6533c"]
    };

    return (<ReactECharts option={option} />);
}
// Stackedarea Chart
export function Stackedarea() {
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                label: {
                    backgroundColor: '#6a7985'
                }
            }
        },
        legend: {
            data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
            textStyle: {
                color: '#777'
            }
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                boundaryGap: false,
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                axisLine: {
                    lineStyle: {
                        color: "#8c9097"
                    }
                }
            }
        ],
        yAxis: [
            {
                type: 'value',
                axisLine: {
                    lineStyle: {
                        color: "#8c9097"
                    }
                },
                splitLine: {
                    lineStyle: {
                        color: "rgba(142, 156, 173,0.1)"
                    }
                }
            }
        ],
        series: [
            {
                name: 'Email',
                type: 'line',
                stack: 'Total',
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Union Ads',
                type: 'line',
                stack: 'Total',
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
                data: [220, 182, 191, 234, 290, 330, 310]
            },
            {
                name: 'Video Ads',
                type: 'line',
                stack: 'Total',
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
                data: [150, 232, 201, 154, 190, 330, 410]
            },
            {
                name: 'Direct',
                type: 'line',
                stack: 'Total',
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
                data: [320, 332, 301, 334, 390, 330, 320]
            },
            {
                name: 'Search Engine',
                type: 'line',
                stack: 'Total',
                label: {
                    show: true,
                    position: 'top'
                },
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
                data: [820, 932, 901, 934, 1290, 1330, 1320]
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#49b6f5", "#e6533c"]
    };

    return (<ReactECharts option={option} />);
}
// Steplineechart Chart
export function Steplineechart() {
    const option = {
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['Step Start', 'Step Middle', 'Step End'],
            textStyle: {
                color: '#777'
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                name: 'Step Start',
                type: 'line',
                step: 'start',
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Step Middle',
                type: 'line',
                step: 'middle',
                data: [220, 282, 201, 234, 290, 430, 410]
            },
            {
                name: 'Step End',
                type: 'line',
                step: 'end',
                data: [450, 432, 401, 454, 590, 530, 510]
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#49b6f5", "#e6533c"]
    };

    return (<ReactECharts option={option} />);
}
// Basicbarechart Chart
export function Basicbarechart() {
    const option = {
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                data: [120, 200, 150, 80, 70, 110, 130],
                type: 'bar'
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}
// Backgroundechart Chart
export function Backgroundechart() {
    const option = {
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                data: [120, 200, 150, 80, 70, 110, 130],
                type: 'bar',
                showBackground: true,
                backgroundStyle: {
                    color: 'rgba(180, 180, 180, 0.2)'
                }
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}
// Singlebarechart Chart
export function Singlebarechart() {
    const option = {
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                data: [
                    120,
                    {
                        value: 200,
                        itemStyle: {
                            color: '#45D65B'
                        }
                    },
                    150,
                    80,
                    70,
                    110,
                    130
                ],
                type: 'bar'
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}
// Waterfallechart Chart
export function Waterfallechart() {
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            formatter: function (params) {
                const tar = params[1];
                return tar.name + '<br/>' + tar.seriesName + ' : ' + tar.value;
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            splitLine: { show: false },
            data: ['Total', 'Rent', 'Utilities', 'Transportation', 'Meals', 'Other'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                name: 'Placeholder',
                type: 'bar',
                stack: 'Total',
                itemStyle: {
                    borderColor: 'transparent',
                    color: 'transparent'
                },
                emphasis: {
                    itemStyle: {
                        borderColor: 'transparent',
                        color: 'transparent'
                    }
                },
                data: [0, 1700, 1400, 1200, 300, 0]
            },
            {
                name: 'Life Cost',
                type: 'bar',
                stack: 'Total',
                label: {
                    show: true,
                    position: 'inside'
                },
                data: [2900, 1200, 300, 200, 900, 300]
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}
// Negativeechart Chart
const labelRight = {
    position: 'right'
};
export function Negativeechart() {
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            position: 'top',
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        yAxis: {
            type: 'category',
            axisLine: {
                show: false,
                lineStyle: {
                    color: "#8c9097"
                }
            },
            axisLabel: { show: false },
            axisTick: { show: false },
            splitLine: {
                show: false,
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            },
            data: [
                'ten',
                'nine',
                'eight',
                'seven',
                'six',
                'five',
                'four',
                'three',
                'two',
                'one'
            ],
            // axisLine: {
            //     lineStyle: {
            //         color: "#8c9097"
            //     }
            // },
            // splitLine: {
            //     lineStyle: {
            //         color: "rgba(142, 156, 173,0.1)"
            //     }
            // }
        },
        series: [
            {
                name: 'Cost',
                type: 'bar',
                stack: 'Total',
                label: {
                    show: true,
                    formatter: '{b}'
                },
                data: [
                    { value: -0.07, label: labelRight },
                    { value: -0.09, label: labelRight },
                    0.2,
                    0.44,
                    { value: -0.23, label: labelRight },
                    0.08,
                    { value: -0.17, label: labelRight },
                    0.47,
                    { value: -0.36, label: labelRight },
                    0.18
                ]
            }
        ],
        color: "#cb5ff0"
    };

    return (<ReactECharts option={option} />);
}

// Horizontalechart Chart
export function Horizontalechart() {
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            textStyle: {
                color: '#777'
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            boundaryGap: [0, 0.01],
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        yAxis: {
            type: 'category',
            data: ['Brazil', 'Indonesia', 'USA', 'India', 'China', 'World'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                name: '2011',
                type: 'bar',
                data: [18203, 23489, 29034, 104970, 131744, 630230]
            },
            {
                name: '2012',
                type: 'bar',
                data: [19325, 23438, 31000, 121594, 134141, 681807]
            }
        ],
        color: ["#cb5ff0", "#45D65B"]
    };

    return (<ReactECharts option={option} />);
}

// Horizontalstackechart Chart
export function Horizontalstackechart() {
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                // Use axis to trigger tooltip
                type: 'shadow' // 'shadow' as default; can also be 'line' or 'shadow'
            }
        },
        legend: {
            textStyle: {
                color: '#777'
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '20%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        yAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                name: 'Direct',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [320, 302, 301, 334, 390, 330, 320]
            },
            {
                name: 'Mail Ad',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Affiliate Ad',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [220, 182, 191, 234, 290, 330, 310]
            },
            {
                name: 'Video Ad',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [150, 212, 201, 154, 190, 330, 410]
            },
            {
                name: 'Search Engine',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [820, 832, 901, 934, 1290, 1330, 1320]
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#e6533c", "#49b6f5"]
    };

    return (<ReactECharts option={option} />);
}

// Pieechart Chart
export function Pieechart() {
    const option = {
        tooltip: {
            trigger: 'item'
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            textStyle: {
                color: '#777'
            }
        },
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: '50%',
                data: [
                    { value: 1048, name: 'Search Engine' },
                    { value: 735, name: 'Direct' },
                    { value: 580, name: 'Email' },
                    { value: 484, name: 'Union Ads' },
                    { value: 300, name: 'Video Ads' }
                ],
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#e6533c", "#49b6f5"]
    };

    return (<ReactECharts option={option} />);
}
// Doughnutchart Chart
export function Doughnutchart() {
    const option = {
        tooltip: {
            trigger: 'item'
        },
        legend: {
            top: '0%',
            left: 'center',
            textStyle: {
                color: '#777'
            }
        },
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '17',
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    { value: 1048, name: 'Search Engine' },
                    { value: 735, name: 'Direct' },
                    { value: 580, name: 'Email' },
                    { value: 484, name: 'Union Ads' },
                    { value: 300, name: 'Video Ads' }
                ]
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#e6533c", "#49b6f5"]
    };

    return (<ReactECharts option={option} />);
}
// Basicscatter Chart
export function Basicscatter() {
    const option = {
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        yAxis: {
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        series: [
            {
                symbolSize: 20,
                data: [
                    [10.0, 8.04],
                    [8.07, 6.95],
                    [13.0, 7.58],
                    [9.05, 8.81],
                    [11.0, 8.33],
                    [14.0, 7.66],
                    [13.4, 6.81],
                    [10.0, 6.33],
                    [14.0, 8.96],
                    [12.5, 6.82],
                    [9.15, 7.2],
                    [11.5, 7.2],
                    [3.03, 4.23],
                    [12.2, 7.83],
                    [2.02, 4.47],
                    [1.05, 3.33],
                    [4.05, 4.96],
                    [6.03, 7.24],
                    [12.0, 6.26],
                    [12.0, 8.84],
                    [7.08, 5.82],
                    [5.02, 5.68]
                ],
                type: 'scatter'
            }
        ],
        color: ["#cb5ff0"]
    };

    return (<ReactECharts option={option} />);
}

// Bubblechart Chart
// var _app = {};
// var _option;
const data = [
    [
        [28604, 77, 17096869, 'Australia', 1990],
        [31163, 77.4, 27662440, 'Canada', 1990],
        [1516, 68, 1154605773, 'China', 1990],
        [13670, 74.7, 10582082, 'Cuba', 1990],
        [28599, 75, 4986705, 'Finland', 1990],
        [29476, 77.1, 56943299, 'France', 1990],
        [31476, 75.4, 78958237, 'Germany', 1990],
        [28666, 78.1, 254830, 'Iceland', 1990],
        [1777, 57.7, 870601776, 'India', 1990],
        [29550, 79.1, 122249285, 'Japan', 1990],
        [2076, 67.9, 20194354, 'North Korea', 1990],
        [12087, 72, 42972254, 'South Korea', 1990],
        [24021, 75.4, 3397534, 'New Zealand', 1990],
        [43296, 76.8, 4240375, 'Norway', 1990],
        [10088, 70.8, 38195258, 'Poland', 1990],
        [19349, 69.6, 147568552, 'Russia', 1990],
        [10670, 67.3, 53994605, 'Turkey', 1990],
        [26424, 75.7, 57110117, 'United Kingdom', 1990],
        [37062, 75.4, 252847810, 'United States', 1990]
    ],
    [
        [44056, 81.8, 23968973, 'Australia', 2015],
        [43294, 81.7, 35939927, 'Canada', 2015],
        [13334, 76.9, 1376048943, 'China', 2015],
        [21291, 78.5, 11389562, 'Cuba', 2015],
        [38923, 80.8, 5503457, 'Finland', 2015],
        [37599, 81.9, 64395345, 'France', 2015],
        [44053, 81.1, 80688545, 'Germany', 2015],
        [42182, 82.8, 329425, 'Iceland', 2015],
        [5903, 66.8, 1311050527, 'India', 2015],
        [36162, 83.5, 126573481, 'Japan', 2015],
        [1390, 71.4, 25155317, 'North Korea', 2015],
        [34644, 80.7, 50293439, 'South Korea', 2015],
        [34186, 80.6, 4528526, 'New Zealand', 2015],
        [64304, 81.6, 5210967, 'Norway', 2015],
        [24787, 77.3, 38611794, 'Poland', 2015],
        [23038, 73.13, 143456918, 'Russia', 2015],
        [19360, 76.5, 78665830, 'Turkey', 2015],
        [38225, 81.4, 64715810, 'United Kingdom', 2015],
        [53354, 79.1, 321773631, 'United States', 2015]
    ]
];
export function Bubblechart() {
    const option = {
        backgroundColor: new echarts.graphic.RadialGradient(0.3, 0.3, 0.8, [
            {
                offset: 0,
                color: 'transparent'
            },
            {
                offset: 1,
                color: 'transparent'
            }
        ]),
        legend: {
            right: '10%',
            top: '3%',
            data: ['1990', '2015'],
            textStyle: {
                color: '#777'
            }
        },
        grid: {
            left: '0%',
            right: '0%',
            bottom: '0%',
            top: '10%'
        },
        xAxis: {
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        yAxis: {
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            },
            scale: true
        },
        series: [
            {
                name: '1990',
                data: data[0],
                type: 'scatter',
                symbolSize: function (data) {
                    return Math.sqrt(data[2]) / 5e2;
                },
                emphasis: {
                    focus: 'series',
                    label: {
                        show: true,
                        formatter: function (param) {
                            return param.data[3];
                        },
                        position: 'top'
                    }
                },
                itemStyle: {
                    shadowBlur: 10,
                    shadowColor: 'rgba(25, 100, 150, 0.5)',
                    shadowOffsetY: 5,
                    color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                        {
                            offset: 0,
                            color: 'rgb(94, 154, 166)'
                        },
                        {
                            offset: 1,
                            color: 'rgb(94, 154, 166)'
                        }
                    ])
                }
            },
            {
                name: '2015',
                data: data[1],
                type: 'scatter',
                symbolSize: function (data) {
                    return Math.sqrt(data[2]) / 5e2;
                },
                emphasis: {
                    focus: 'series',
                    label: {
                        show: true,
                        formatter: function (param) {
                            return param.data[3];
                        },
                        position: 'top'
                    }
                },
                itemStyle: {
                    shadowBlur: 10,
                    shadowColor: 'rgba(120, 36, 50, 0.5)',
                    shadowOffsetY: 5,
                    color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                        {
                            offset: 0,
                            color: 'rgb(185, 93, 75)'
                        },
                        {
                            offset: 1,
                            color: 'rgb(185, 93, 75)'
                        }
                    ])
                }
            }
        ],
        color: ["#49b6f5", "#e6533c"]
    };

    return (<ReactECharts option={option} />);
}

// Candlestickechart Chart
export function Candlestickechart() {
    const option = {
        grid: {
            left: '5%',
            right: '0%',
            bottom: '10%',
            top: '10%'
        },
        xAxis: {
            data: ['2017-10-24', '2017-10-25', '2017-10-26', '2017-10-27'],
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: "rgba(142, 156, 173,0.1)"
                }
            }
        },
        yAxis: {
            axisLine: {
                lineStyle: {
                    color: "#8c9097"
                }
            },
            splitLine: {
                lineStyle: {
                    color: "rgba(142, 156, 173,0.1)"
                }
            },
        },
        series: [
            {
                type: 'candlestick',
                data: [
                    [20, 34, 10, 38],
                    [40, 35, 30, 50],
                    [31, 38, 33, 44],
                    [38, 15, 5, 42]
                ],
                itemStyle: {
                    normal: {
                        color: "#cb5ff0",
                        color0: "#45D65B",
                        borderColor: "#cb5ff0",
                        borderColor0: "#45D65B",
                    }
                }
            }
        ]
    };

    return (<ReactECharts option={option} />);
}
// Basicradarechart Chart
export function Basicradarechart() {
    const option = {
        legend: {
            data: ['Allocated Budget', 'Actual Spending'],
            left: '0%',
            top: '0%',
            textStyle: {
                color: '#777'
            }
        },
        radar: {
            indicator: [
                { name: 'Sales', max: 6500 },
                { name: 'Administration', max: 16000 },
                { name: 'Information Technology', max: 30000 },
                { name: 'Customer Support', max: 38000 },
                { name: 'Development', max: 52000 },
                { name: 'Marketing', max: 25000 }
            ]
        },
        series: [
            {
                name: 'Budget vs spending',
                type: 'radar',
                data: [
                    {
                        value: [4200, 3000, 20000, 35000, 50000, 18000],
                        name: 'Allocated Budget'
                    },
                    {
                        value: [5000, 14000, 28000, 26000, 42000, 21000],
                        name: 'Actual Spending'
                    }
                ]
            }
        ],
        color: ["#cb5ff0", "#45D65B"]
    };

    return (<ReactECharts option={option} />);
}
// Heatmapechart Chart
function getVirtulData(year) {
    year = year || '2017';
    const date = +echarts.number.parseDate(year + '-01-01');
    const end = +echarts.number.parseDate(+year + 1 + '-01-01');
    const dayTime = 3600 * 24 * 1000;
    const data = [];
    for (let time = date; time < end; time += dayTime) {
        data.push([
            echarts.format.formatTime('yyyy-MM-dd', time),
            Math.floor(Math.random() * 10000)
        ]);
    }
    return data;
}
export function Heatmapechart() {
    const option = {
        title: {
            top: 30,
            left: 'center',
            text: 'Daily Step Count'
        },
        tooltip: {},
        visualMap: {
            min: 0,
            max: 10000,
            type: 'piecewise',
            orient: 'horizontal',
            left: 'center',
            top: 65
        },
        calendar: {
            top: 120,
            left: 30,
            right: 30,
            cellSize: ['auto', 13],
            range: '2016',
            itemStyle: {
                borderWidth: 0.5
            },
            yearLabel: { show: false }
        },
        series: {
            type: 'heatmap',
            coordinateSystem: 'calendar',
            data: getVirtulData('2016')
        }
    };

    return (<ReactECharts option={option} />);
}

// Treemapechart Chart
export function Treemapechart() {
    const option = {
        series: [
            {
                type: 'treemap',
                data: [
                    {
                        name: 'nodeA',
                        value: 10,
                        children: [
                            {
                                name: 'nodeAa',
                                value: 4
                            },
                            {
                                name: 'nodeAb',
                                value: 6
                            }
                        ]
                    },
                    {
                        name: 'nodeB',
                        value: 20,
                        children: [
                            {
                                name: 'nodeBa',
                                value: 20,
                                children: [
                                    {
                                        name: 'nodeBa1',
                                        value: 20
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ],
        color: ["#cb5ff0", "#45D65B"]
    };

    return (<ReactECharts option={option} />);
}
// Funnelechart Chart
export function Funnelechart() {
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b} : {c}%'
        },
        toolbox: {
            feature: {
                dataView: { readOnly: false },
                restore: {},
                saveAsImage: {}
            }
        },
        legend: {
            data: ['Show', 'Click', 'Visit', 'Inquiry', 'Order'],
            textStyle: {
                color: '#777'
            }
        },
        series: [
            {
                name: 'Funnel',
                type: 'funnel',
                left: '10%',
                top: 60,
                bottom: 60,
                width: '80%',
                min: 0,
                max: 100,
                minSize: '0%',
                maxSize: '100%',
                sort: 'descending',
                gap: 2,
                label: {
                    show: true,
                    position: 'inside'
                },
                labelLine: {
                    length: 10,
                    lineStyle: {
                        width: 1,
                        type: 'solid'
                    }
                },
                itemStyle: {
                    borderColor: '#fff',
                    borderWidth: 1
                },
                emphasis: {
                    label: {
                        fontSize: 20
                    }
                },
                data: [
                    { value: 60, name: 'Visit' },
                    { value: 40, name: 'Inquiry' },
                    { value: 20, name: 'Order' },
                    { value: 80, name: 'Click' },
                    { value: 100, name: 'Show' }
                ]
            }
        ],
        color: ["#cb5ff0", "#45D65B", "#f5b849", "#e6533c", "#49b6f5"]
    };

    return (<ReactECharts option={option} />);
}
// Gaugeechart Chart
export function Gaugeechart() {
    const option = {
        tooltip: {
            formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
            {
                name: 'Pressure',
                type: 'gauge',
                progress: {
                    show: true
                },
                detail: {
                    valueAnimation: true,
                    formatter: '{value}'
                },
                data: [
                    {
                        value: 50,
                        name: 'SCORE'
                    }
                ]
            }
        ],
        color: ["#cb5ff0"]
    };

    return (<ReactECharts option={option} />);
}
//Simplegraphechart Chart
export function Simplegraph() {
    const option = {
        tooltip: {},
        animationDurationUpdate: 1500,
        animationEasingUpdate: 'quinticInOut',
        series: [
            {
                type: 'graph',
                layout: 'none',
                symbolSize: 50,
                roam: true,
                label: {
                    show: true
                },
                edgeSymbol: ['circle', 'arrow'],
                edgeSymbolSize: [4, 10],
                edgeLabel: {
                    fontSize: 20
                },
                data: [
                    {
                        name: 'Node 1',
                        x: 300,
                        y: 300
                    },
                    {
                        name: 'Node 2',
                        x: 800,
                        y: 300
                    },
                    {
                        name: 'Node 3',
                        x: 550,
                        y: 100
                    },
                    {
                        name: 'Node 4',
                        x: 550,
                        y: 500
                    }
                ],
                links: [
                    {
                        source: 0,
                        target: 1,
                        symbolSize: [5, 20],
                        label: {
                            show: true
                        },
                        lineStyle: {
                            width: 5,
                            curveness: 0.2
                        }
                    },
                    {
                        source: 'Node 2',
                        target: 'Node 1',
                        label: {
                            show: true
                        },
                        lineStyle: {
                            curveness: 0.2
                        }
                    },
                    {
                        source: 'Node 1',
                        target: 'Node 3'
                    },
                    {
                        source: 'Node 2',
                        target: 'Node 3'
                    },
                    {
                        source: 'Node 2',
                        target: 'Node 4'
                    },
                    {
                        source: 'Node 1',
                        target: 'Node 4'
                    }
                ],
                lineStyle: {
                    opacity: 0.9,
                    width: 2,
                    curveness: 0
                }
            }
        ],
        color: ["#cb5ff0"]
    };

    return (<ReactECharts option={option} />);
}


//Chart.JS functionality

//  LineChart

Chart.defaults.borderColor = "rgba(142, 156, 173,0.1)", Chart.defaults.color = "#8c9097";
const Option1 = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
    cutout: 90,
};
const Data1 = {
    type: 'line',
    labels: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
    ],
    datasets: [{
        label: 'My First dataset',
        backgroundColor: 'rgb(197 78 238)',
        borderColor: 'rgb(197 78 238)',
        data: [0, 10, 5, 2, 20, 30, 45],
    }]
};
export function Chartjsline() {
    return <Line options={Option1} data={Data1} height='300px' />;
}

//  Barchart
const Option2 = {

    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
    scales: {
        y: {
            beginAtZero: true
        }
    }
};
const Data2 = {
    type: 'bar',
    labels: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
    ],
    datasets: [{
        label: 'My First Dataset',
        data: [65, 59, 80, 81, 56, 55, 40],
        
        backgroundColor: [
            'rgba(132, 90, 223, 0.2)',
            'rgba(35, 183, 229, 0.2)',
            'rgba(245, 184, 73, 0.2)',
            'rgba(73, 182, 245, 0.2)',
            'rgba(230, 83, 60, 0.2)',
            'rgba(38, 191, 148, 0.2)',
            'rgba(35, 35, 35, 0.2)'
        ],
        color: 'rgba(132, 90, 223, 0.2)',
        borderColor: [
            'rgb(197 78 238)',
            'rgb(84 215 117)',
            'rgb(245, 184, 73)',
            'rgb(73, 182, 245)',
            'rgb(230, 83, 60)',
            'rgb(38, 191, 148)',
            'rgb(35, 35, 35)'
        ],
        borderWidth: 1
    }]
};
export function Chartjsbar() {
    return <Bar options={Option2} data={Data2} height='300px' />;
}
//pie
const Option3 = {

    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
};
const Data3 = {
    type: 'pie',
    labels: [
        'Red',
        'Blue',
        'Yellow'
    ],
    datasets: [{
        label: 'My First Dataset',
        data: [300, 50, 100],
        backgroundColor: [
            'rgb(197 78 238)',
            'rgb(84 215 117)',
            'rgb(245, 184, 73)'
        ],
        hoverOffset: 4
    }]
};
export function Chartjspie() {
    return <Pie options={Option3} data={Data3} height='300px' />;
}
//donut
const Option4 = {

    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
};
const Data4 = {
    type: 'donut',
    labels: [
        'Red',
        'Blue',
        'Yellow'
    ],
    datasets: [{
        label: 'My First Dataset',
        data: [300, 50, 100],
        backgroundColor: [
            'rgb(197 78 238)',
            'rgb(84 215 117)',
            'rgb(245, 184, 73)'
        ],
        hoverOffset: 4
    }]
};
export function Chartjsdonut() {
    return <Doughnut options={Option4} data={Data4} height='300px' />;
}

//Mixed
const Option5 = {

    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
    scales: {
        y: {
            beginAtZero: true
        }
    }
};
const Data5 = {
    labels: [
        'January',
        'February',
        'March',
        'April'
    ],
    datasets: [
        {
            type: 'bar',
            label: 'Bar Dataset',
            data: ['10', '20', '30', '40'],
            borderColor: 'rgb(132, 90, 223)',
            backgroundColor: 'rgba(132, 90, 223, 0.2)'
        },
        {
            type: 'line',
            label: 'Line Dataset',
            data: ['50', '50', '50', '50'],
            fill: false,
            borderColor: 'rgb(84 215 117)'
        }
    ]
};
export function Chartjsmixed() {
    return (
        <Scatter options={Option5} data={Data5} height='300px' />
    );
}
//Polar
const Option6 = {

    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },

};
const Data6 = {
    type: 'polarArea',
    labels: [
        'Red',
        'Green',
        'Yellow',
        'Grey',
        'Blue'
    ],
    datasets: [{
        label: 'My First Dataset',
        data: [11, 16, 7, 3, 14],
        backgroundColor: [
            'rgb(197 78 238)',
            'rgb(84 215 117)',
            'rgb(245, 184, 73)',
            'rgb(201, 203, 207)',
            'rgb(35, 183, 229)'
        ]
    }]
};
export function Chartjspolar() {
    return (
        <PolarArea options={Option6} data={Data6} height='300px' />
    );
}

//Radar
const Option7 = {

    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
    elements: {
        line: {
            borderWidth: 3
        }
    }

};
const Data7 = {
    type: 'radar',
    labels: [
        'Eating',
        'Drinking',
        'Sleeping',
        'Designing',
        'Coding',
        'Cycling',
        'Running'
    ],
    datasets: [{
        label: 'My First Dataset',
        data: [65, 59, 90, 81, 56, 55, 40],
        fill: true,
        backgroundColor: 'rgba(132, 90, 223, 0.2)',
        borderColor: 'rgb(197 78 238)',
        pointBackgroundColor: 'rgb(132, 90, 223)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(132, 90, 223)'
    }, {
        label: 'My Second Dataset',
        data: [28, 48, 40, 19, 96, 27, 100],
        fill: true,
        backgroundColor: 'rgba(35, 183, 229, 0.2)',
        borderColor: 'rgb(84 215 117)',
        pointBackgroundColor: 'rgb(35, 183, 229)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(35, 183, 229)'
    }]
};
export function Chartjsradial() {
    return (
        <Radar options={Option7} data={Data7} height='300px' />
    );
}

//Radar
const Option8 = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    },
    scales: {
        x: {
            type: 'linear',
            position: 'bottom'
        }
    }

};
const Data8 = {
    type: 'scatter',
    datasets: [{
        label: 'Scatter Dataset',
        data: [{
            x: -10,
            y: 0
        }, {
            x: 0,
            y: 10
        }, {
            x: 10,
            y: 5
        }, {
            x: 0.5,
            y: 5.5
        }],
        backgroundColor: 'rgb(197 78 238)'
    }],
};
export function Chartjsscatter() {
    return (
        <Scatter options={Option8} data={Data8} height='300px' />
    );
}
//Bubble
const Option9 = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
        },
    }

};
const Data9 = {
    type: 'bubble',
    datasets: [{
        label: 'First Dataset',
        data: [{
            x: 20,
            y: 30,
            r: 15
        }, {
            x: 40,
            y: 10,
            r: 10
        }],
        backgroundColor: 'rgb(197 78 238)'
    }]
};
export function Chartjsbubble() {
    return (
        <Bubble options={Option9} data={Data9} height='300px' />
    );
}

