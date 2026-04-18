"use client";

import React, { useEffect, useRef } from "react";
import ApexCharts from "apexcharts";

/**
 * ApexChart Component (Vanilla Wrapper)
 *
 * A reusable React wrapper for ApexCharts.
 * Avoids peer dependency conflicts with React 19+.
 *
 * Requires: npm install apexcharts
 *
 * @param {{ options?: Object, series?: Array, type?: string, height?: string|number }} props
 *
 * @example
 * <ApexChart
 *   type="bar"
 *   height={350}
 *   series={[{ name: 'Sales', data: [30, 40, 35, 50] }]}
 *   options={{ xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr'] } }}
 * />
 */
export default function ApexChart({
    options = {},
    series = [],
    type = "line",
    height = 350,
}) {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (chartRef.current) {
            chartInstance.current = new ApexCharts(chartRef.current, {
                ...options,
                series,
                chart: {
                    ...options.chart,
                    type,
                    height,
                },
            });

            chartInstance.current.render();
        }

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, []);

    useEffect(() => {
        if (chartInstance.current && series) {
            chartInstance.current.updateSeries(series, true);
        }
    }, [series]);

    useEffect(() => {
        if (chartInstance.current && options) {
            chartInstance.current.updateOptions(options, false, true);
        }
    }, [options]);

    return <div ref={chartRef} />;
}
