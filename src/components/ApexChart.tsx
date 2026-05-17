"use client";

import React, { useEffect, useRef } from "react";
export default function ApexChart({
    options = {},
    series = [],
    type = "line",
    height = 350,
}) {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        let isMounted = true;

        const initChart = async () => {
            if (typeof window === "undefined" || !chartRef.current) return;

            try {
                // Dynamically import apexcharts only in the browser
                const { default: ApexCharts } = await import("apexcharts");

                if (!isMounted || !chartRef.current) return;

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
            } catch (err) {
                console.error("Failed to load ApexCharts:", err);
            }
        };

        initChart();

        return () => {
            isMounted = false;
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
