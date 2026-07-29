document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const initialInvestmentEl = document.getElementById('initialInvestment');
    const monthlySIPEl = document.getElementById('monthlySIP');
    const returnRateEl = document.getElementById('returnRate');
    const tenureEl = document.getElementById('tenure');
    const inflationToggleEl = document.getElementById('inflationToggle');

    const initialInvestmentValEl = document.getElementById('initialInvestmentVal');
    const monthlySIPValEl = document.getElementById('monthlySIPVal');
    const returnRateValEl = document.getElementById('returnRateVal');
    const tenureValEl = document.getElementById('tenureVal');

    const totalInvestedText = document.getElementById('totalInvestedText');
    const estimatedReturnsText = document.getElementById('estimatedReturnsText');
    const totalValueText = document.getElementById('totalValueText');

    const ctx = document.getElementById('compoundingChart').getContext('2d');
    let compoundingChart;

    const INFLATION_RATE = 3; // 3% default inflation rate

    // Formatter for currency
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(value);
    };

    // Calculate Data
    const calculateData = () => {
        const P = parseFloat(initialInvestmentEl.value);
        const PMT = parseFloat(monthlySIPEl.value);
        const r = parseFloat(returnRateEl.value) / 100;
        const t = parseInt(tenureEl.value);
        const adjustInflation = inflationToggleEl.checked;
        const inflationRate = INFLATION_RATE / 100;

        let labels = [];
        let investedData = [];
        let returnData = [];
        let totalInvested = P;

        for (let year = 0; year <= t; year++) {
            labels.push(`Year ${year}`);
            
            if (year === 0) {
                investedData.push(P);
                returnData.push(0);
                continue;
            }

            // Calculate future value of lump sum
            const fvLump = P * Math.pow(1 + r, year);
            // Calculate future value of SIP (compounded monthly)
            const months = year * 12;
            const monthlyRate = r / 12;
            let fvSIP = 0;
            if (PMT > 0 && r > 0) {
                fvSIP = PMT * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
            } else if (PMT > 0 && r === 0) {
                fvSIP = PMT * months;
            }

            let totalValue = fvLump + fvSIP;
            let currentInvested = P + (PMT * 12 * year);

            if (adjustInflation) {
                // Adjust for inflation (Present Value)
                totalValue = totalValue / Math.pow(1 + inflationRate, year);
            }

            // Sometimes the math can create negative returns if inflation is very high, 
            // but for visualization we keep it as totalValue - currentInvested
            let currentReturns = totalValue - currentInvested;
            
            investedData.push(currentInvested);
            returnData.push(currentReturns);
            
            if (year === t) {
                totalInvested = currentInvested;
            }
        }

        const finalInvested = totalInvested;
        const finalTotalValue = investedData[t] + returnData[t];
        const finalReturns = finalTotalValue - finalInvested;

        return { labels, investedData, returnData, finalInvested, finalReturns, finalTotalValue };
    };

    // Update UI
    const updateUI = () => {
        // Update labels
        initialInvestmentValEl.textContent = formatCurrency(initialInvestmentEl.value);
        monthlySIPValEl.textContent = formatCurrency(monthlySIPEl.value);
        returnRateValEl.textContent = returnRateEl.value + '%';
        tenureValEl.textContent = tenureEl.value + ' Yrs';

        const data = calculateData();

        // Update Summary Cards
        totalInvestedText.textContent = formatCurrency(data.finalInvested);
        estimatedReturnsText.textContent = formatCurrency(data.finalReturns);
        totalValueText.textContent = formatCurrency(data.finalTotalValue);

        // Update Chart
        if (compoundingChart) {
            compoundingChart.data.labels = data.labels;
            compoundingChart.data.datasets[0].data = data.investedData;
            compoundingChart.data.datasets[1].data = data.returnData;
            compoundingChart.update();
        } else {
            // Initialize Chart
            Chart.defaults.color = '#94a3b8';
            Chart.defaults.font.family = "'Inter', sans-serif";
            
            compoundingChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.labels,
                    datasets: [
                        {
                            label: 'Total Invested',
                            data: data.investedData,
                            backgroundColor: 'rgba(59, 130, 246, 0.8)',
                            borderRadius: 4,
                            stacked: true,
                        },
                        {
                            label: 'Returns Earned',
                            data: data.returnData,
                            backgroundColor: 'rgba(16, 185, 129, 0.8)',
                            borderRadius: 4,
                            stacked: true,
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        mode: 'index',
                        intersect: false,
                    },
                    plugins: {
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    if (context.parsed.y !== null) {
                                        label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(context.parsed.y);
                                    }
                                    return label;
                                }
                            }
                        },
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true,
                                padding: 20
                            }
                        }
                    },
                    scales: {
                        x: {
                            stacked: true,
                            grid: {
                                display: false,
                                drawBorder: false
                            }
                        },
                        y: {
                            stacked: true,
                            grid: {
                                color: 'rgba(255, 255, 255, 0.05)',
                                drawBorder: false
                            },
                            ticks: {
                                callback: function(value) {
                                    if (value >= 1000000) {
                                        return '$' + (value / 1000000).toFixed(1) + 'M';
                                    }
                                    return '$' + (value / 1000) + 'k';
                                }
                            }
                        }
                    }
                }
            });
        }
    };

    // Event Listeners
    const inputs = [initialInvestmentEl, monthlySIPEl, returnRateEl, tenureEl, inflationToggleEl];
    inputs.forEach(input => {
        input.addEventListener('input', updateUI);
    });

    // Initial render
    updateUI();
});
