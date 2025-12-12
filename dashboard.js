// Google Sheets Configuration - Using public published link
const SHEET_ID = '1ux6R5Eu9_bdL0lBYXlJRX_b_rXbBRjkh';
// PASTE YOUR PUBLISHED GOOGLE SHEET CSV LINK HERE
// Example: https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?output=csv
const SHEET_URL = `SAMPLE_DATA`; // Currently using local sample data

// For now, we'll use a proxy or load sample data
// Let's create a simple solution that works locally

// Data Storage
let dashboardData = {
    records: [],
    kpis: {
        totalRecargas: 0,
        clientesOK: 0,
        clientesRiesgo: 0,
        ciudadesActivas: 0,
        totalOctubre: 0,
        totalNoviembre: 0,
        totalDiciembre: 0
    }
};

// Sample data from your spreadsheet (we'll load this initially)
const SAMPLE_DATA = `ITEM,NOMBRE CON APARTAMENTO,CIUDAD,TIPO DE CONTRATO,MES DE INFORME,TELEFONO,ULTIMA FECHA DE RECARGA DEL MES ,MONTO ULTIMA RECARGA $,Octubre,NOVIEMBRE 17,DICIEMBE,MONTO TOTAL MES $,FRECUENCIA DE RECARGA X MES ACTUAL,ESTADO ,RESPUESTA,OBSERVACIÃ“N
1,EDITH GUTIERREZ APTO 302,SANTA MARTA,MEMBRESIA,DICIEMBRE,3002433349,,,,,,,,EN RIESGO
2,MARIA TERESA HERRERA APTO 1106,SANTA MARTA,MEMBRESIA,DICIEMBRE,3002433349,,"$394,209.00",,,,,EN RIESGO
3,RAFAEL FELIPE GÃ“MEZ URIBE  APTO 902,SANTA MARTA,MEMBRESIA,DICIEMBRE,3002433349,,,,,,,,EN RIESGO,D
4,ALBERTO BELLO ACOSTA APTO 501,SANTA MARTA,MEMBRESIA,DICIEMBRE,3003850468,4 diciembre,"$176,400.00","$70,560.00","$176,400.00","$176,400.00","$176,400.00",1,OK
5,EVERYPLACE SAS VERGEL APTO 707,MEDELLIN,MEMBRESIA,DICIEMBRE,3206954113,,,,,,,,EN RIESGO
6,EVERYPLACE SAS CASA GRANDE INT 501,MEDELLIN,MEMBRESIA,DICIEMBRE,3206954113,,,,,,,,EN RIESGO
7,SOL ANGEL PINEDA MERA APTO 01-1406,CALI,MEMBRESIA,DICIEMBRE,3013798400,8 noviembre,"$270,000.00","$197,640.00","$270,000.00",,,,OK
8,MARTHA LUCILA FORERO GÃ“MEZ APTO 210,SANTA MARTA,MEMBRESIA,DICIEMBRE,3138405499,,,,,,,,EN RIESGO
9,MARTHA LUCILA FORERO GÃ“MEZ APTO 301,SANTA MARTA,MEMBRESIA,DICIEMBRE,3138405499,,,,,,,,EN RIESGO
10,JONATHAN SERRANO APTO 911,CUCUTA,MEMBRESIA,DICIEMBRE,3204977102,,,,,,,,EN RIESGO
11,ANY CAROLINA SAEZ APTO 905,SANTA MARTA,,DICIEMBRE,3162271915,5 diciembre,"$185,472.00","$1,675,896.00","$1,483,776.00","$185,472.00","$185,472.00",1,OK
12,HEIDY PACHECO APTO 202,MONTERIA,,DICIEMBRE,3122967523,5 diciembre,"$7,000.00","$302,040.00","$484,820.00","$57,000.00","$57,000.00",2,OK
13,JAIRO ERNESTO BERNAL MUNERA 6,CUCUTA,MEMBRESIA,DICIEMBRE,3013462449,,,,,,,,EN RIESGO
14,JAIRO ERNESTO BERNAL MUNERA 8,CUCUTA,MEMBRESIA,DICIEMBRE,3013462449,,,,,,,,EN RIESGO
15,JAIRO ERNESTO BERNAL MUNERA 4,CUCUTA,MEMBRESIA,DICIEMBRE,3013462449,,,,,,,,EN RIESGO
16,JAIRO ERNESTO BERNAL MUNERA 1,CUCUTA,MEMBRESIA,DICIEMBRE,3013462449,2 noviembre,"$192,000.00","$360,000.00","$192,000.00",,,,EN RIESGO
17,JAIRO ERNESTO BERNAL MUNERA 3,CUCUTA,MEMBRESIA,DICIEMBRE,3013462449,2 noviembre,"$172,800.00","$86,400.00","$172,800.00",,,,EN RIESGO
18,JULIE CAROLINA RODRIGUEZ FORERO APTO 904,BARRANQUILLA,MEMBRESIA,DICIEMBRE,3144019009,17 noviembre,"$185,550.00","$330,350.00","$368,250.00",,,,EN RIESGO,F
19,JOHN JAIRO VILLALBA RIZO APTO 301,MONTERIA,MEMBRESIA,DICIEMBRE,3053748857,24 noviembre,"$210,001.00","$300,003.00","$210,001.00",,,,OK,A
20,JOHN JAIRO VILLALBA RIZO APTO 202,MONTERIA,MEMBRESIA,DICIEMBRE,3053748857,24 noviembre,"$210,001.00","$395,880.00","$210,001.00",,,,OK,A
21,JOHN JAIRO VILLALBA RIZO CLL28 N,MONTERIA,MEMBRESIA,DICIEMBRE,3053748857,,,,,,,,EN RIESGO
22,DANIEL ALBERTO GOMEZ BONETT APTO 717,CUCUTA,MEMBRESIA,DICIEMBRE,3104701536,5 diciembre,"$87,840.00","$404,064.00","$614,880.00","$193,248.00","$193,248.00",1,OK,A Y E
23,MARIA LOLA FALLA ROJAS REVIERA HUILA,HUILA,MEMBRESIA,DICIEMBRE,3158953893,15 noviembre,"$48,600.00","$105,408.00","$74,952.00",,,,EN RIESGO,A Y F
24,JAVIER ALFREDO RODRIGUEZ BARRIOS APTO 405,SANTA MARTA,MEMBRESIA,DICIEMBRE,3002661553,11 noviembre,"$169,344.00","$589,792.00","$451,584.00",,,,EN RIESGO
25,IVAN  ENRIQUE RODRIGUEZ APTO 202,CUCUTA,,DICIEMBRE,3108156037,19 noviembre,"$399,998.26","$49,997.20","$699,998.00",,,,OK
26,IVAN  ENRIQUE RODRIGUEZ PISO 7 PENTHAUSE,CUCUTA,,DICIEMBRE,3108156037,17 noviembre,"$19,980.00",,"$45,203.00",,,,EN RIESGO
27,IVAN  ENRIQUE RODRIGUEZ APTO 201,CUCUTA,,DICIEMBRE,3108156037,17 noviembre,"$49,997.20","$249,985.00","$1,033.00",,,,EN RIESGO
28,IVAN  ENRIQUE RODRIGUEZ APTO 302,CUCUTA,,DICIEMBRE,3108156037,13 noviembre,"$9,999.44",,"$9,999.44",,,,EN RIESGO
29,IVAN  ENRIQUE RODRIGUEZ APTO 101,CUCUTA,,DICIEMBRE,3108156037,,,,,,,,EN RIESGO
30,IVAN  ENRIQUE RODRIGUEZ APTO 402,CUCUTA,,DICIEMBRE,3108156037,29 noviembre,"$49,997.00","$562,382.00","$49,997.00",,,,EN RIESGO
31,CLARA INÃ‰S HERNANDEZ BUILES APTO 206,SANTA MARTA,MEMBRESIA,DICIEMBRE,3146300155,2 diciembre,"$164,700.00","$894,420.00","$559,900.00","$164,700.00","$164,700.00",1,EN RIESGO
32,ALEJANDRA CASTILLO MÃšNERA 505,SANTA MARTA,,DICIEMBRE,3186591145,13 noviembre,"$74,240.00","$519,680.00","$445,440.00",,,,EN RIESGO
33,ALEJANDRA CASTILLO MÃšNERA 706,SANTA MARTA,,DICIEMBRE,3186591145,3 diciembre,"$74,240.00","$445,440.00","$1,112,000.00","$74,240.00","$74,240.00",1,OK
34,SOLANO MAGDANIEL DEMILIS,VALLEDEUPAR,,DICIEMBRE,3006664406,5 diciembre,"$137,754.00","$1,311,339.00",,"$137,754.00","$137,754.00",1,OK
35,JORGE LUIS ALZATE MARIN INTERIOR 601,MEDELLIN,MEMBRESIA,DICIEMBRE,3148513834,8 noviembre,"$150,003.00","$294,667.00","$262,896.00",,,,EN RIESGO,F`;

// Charts
let ciudadChart, estadoChart, recargasChart, mensualChart;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function () {
    loadDataFromCSV();
    updateLastUpdateTime();

    // Auto-refresh every 5 minutes (will reload from sample data)
    setInterval(() => {
        loadDataFromCSV();
        updateLastUpdateTime();
    }, 300000);
});

// Load Data from CSV
function loadDataFromCSV() {
    try {
        showLoading(true);

        // Parse CSV
        const rows = parseCSV(SAMPLE_DATA);

        // Process data
        dashboardData.records = processRecords(rows);

        // Update dashboard
        calculateKPIs();
        updateDashboard();

        showLoading(false);
        showNotification('âœ… Datos cargados correctamente');

    } catch (error) {
        console.error('Error loading data:', error);
        showLoading(false);
        showNotification('âŒ Error al cargar datos', 'error');
    }
}

// Parse CSV
function parseCSV(csvText) {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',');
    const rows = [];

    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim() === '') continue;

        const values = parseCSVLine(lines[i]);
        if (values.length > 1) {
            const row = {};
            headers.forEach((header, index) => {
                row[header.trim()] = values[index] ? values[index].trim() : '';
            });
            rows.push(row);
        }
    }

    return rows;
}

// Parse CSV Line (handles quotes and commas)
function parseCSVLine(line) {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            values.push(current);
            current = '';
        } else {
            current += char;
        }
    }

    values.push(current);
    return values;
}

// Process Records
function processRecords(rows) {
    return rows.map(row => {
        // Clean money values
        const cleanMoney = (value) => {
            if (!value) return 0;
            return parseFloat(value.replace(/[$,]/g, '')) || 0;
        };

        const processed = {
            id: row['ITEM'] || '',
            nombre: row['NOMBRE CON APARTAMENTO'] || '',
            ciudad: row['CIUDAD'] || '',
            contrato: row['TIPO DE CONTRATO'] || '',
            mes: row['MES DE INFORME'] || '',
            telefono: row['TELEFONO'] || '',
            ultimaFecha: row['ULTIMA FECHA DE RECARGA DEL MES'] || '',
            montoUltima: cleanMoney(row['MONTO ULTIMA RECARGA $']),
            octubre: cleanMoney(row['Octubre']),
            noviembre: cleanMoney(row['NOVIEMBRE 17']),
            diciembre: cleanMoney(row['DICIEMBE']),
            montoTotal: cleanMoney(row['MONTO TOTAL MES $']),
            frecuencia: row['FRECUENCIA DE RECARGA X MES ACTUAL'] || '',
            estado: row['ESTADO'] ? row['ESTADO'].trim() : '',
            observacion: row['OBSERVACIÓN'] || ''
        };

        // Fix for shifted data (e.g. Maria Teresa)
        if (!processed.estado && (processed.frecuencia === 'EN RIESGO' || processed.frecuencia === 'OK')) {
            processed.estado = processed.frecuencia;
            processed.frecuencia = '';
        }

        return processed;
    }).filter(record => record.id && record.nombre);
}

// Calculate KPIs
function calculateKPIs() {
    const records = dashboardData.records;

    // Total Recargas (Octubre + Noviembre + Diciembre)
    dashboardData.kpis.totalRecargas = records.reduce((sum, record) => {
        return sum + (record.octubre || 0) + (record.noviembre || 0) + (record.diciembre || 0);
    }, 0);

    // Individual months
    dashboardData.kpis.totalOctubre = records.reduce((sum, record) => sum + (record.octubre || 0), 0);
    dashboardData.kpis.totalNoviembre = records.reduce((sum, record) => sum + (record.noviembre || 0), 0);
    dashboardData.kpis.totalDiciembre = records.reduce((sum, record) => sum + (record.diciembre || 0), 0);

    // Clientes OK
    dashboardData.kpis.clientesOK = records.filter(r => r.estado === 'OK').length;

    // Clientes en Riesgo
    dashboardData.kpis.clientesRiesgo = records.filter(r => r.estado === 'EN RIESGO').length;

    // Ciudades Activas
    const ciudades = new Set(records.map(r => r.ciudad).filter(c => c));
    dashboardData.kpis.ciudadesActivas = ciudades.size;
}

// Update Dashboard
function updateDashboard() {
    updateKPICards();
    updateTable();
    updateCharts();
    updateAlerts();
}

// Update KPI Cards
function updateKPICards() {
    const kpis = dashboardData.kpis;
    const totalClientes = dashboardData.records.length;

    // Total Recargas
    animateValue('totalRecargas', 0, kpis.totalRecargas, 1000, true);
    document.getElementById('recargasChange').textContent = `${dashboardData.records.length} clientes`;

    // Clientes OK - Direct update to fix display issue
    const okElement = document.getElementById('clientesOK');
    if (okElement) {
        okElement.textContent = kpis.clientesOK;
        // Also update percent
        const okPercent = totalClientes > 0 ? Math.round((kpis.clientesOK / totalClientes) * 100) : 0;
        document.getElementById('clientesOKPercent').textContent = `${okPercent}%`;
    }

    // Clientes en Riesgo - Direct update to fix display issue
    const riesgoElement = document.getElementById('clientesRiesgo');
    if (riesgoElement) {
        riesgoElement.textContent = kpis.clientesRiesgo;
        // Also update percent
        const riesgoPercent = totalClientes > 0 ? Math.round((kpis.clientesRiesgo / totalClientes) * 100) : 0;
        document.getElementById('clientesRiesgoPercent').textContent = `${riesgoPercent}%`;
    }

    // Ciudades Activas
    animateValue('ciudadesActivas', 0, kpis.ciudadesActivas, 1000, false);
    const ciudades = [...new Set(dashboardData.records.map(r => r.ciudad).filter(c => c))];
    document.getElementById('ciudadesList').textContent = ciudades.slice(0, 3).join(', ');

    // Individual Months
    animateValue('totalOctubre', 0, kpis.totalOctubre, 1000, true);
    const octubreCount = dashboardData.records.filter(r => r.octubre > 0).length;
    document.getElementById('octubreClientes').textContent = `${octubreCount} clientes`;

    animateValue('totalNoviembre', 0, kpis.totalNoviembre, 1000, true);
    const noviembreCount = dashboardData.records.filter(r => r.noviembre > 0).length;
    document.getElementById('noviembreClientes').textContent = `${noviembreCount} clientes`;

    animateValue('totalDiciembre', 0, kpis.totalDiciembre, 1000, true);
    const diciembreCount = dashboardData.records.filter(r => r.diciembre > 0).length;
    document.getElementById('diciembreClientes').textContent = `${diciembreCount} clientes`;
}

// Animate Value
function animateValue(id, start, end, duration, isCurrency = false) {
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }

        let displayValue = Math.round(current);
        if (isCurrency) {
            displayValue = '$' + displayValue.toLocaleString('es-CO');
        } else {
            displayValue = displayValue.toLocaleString('es-CO');
        }

        element.textContent = displayValue;
    }, 16);
}

// Update Table
function updateTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    dashboardData.records.forEach(record => {
        const row = document.createElement('tr');
        row.className = 'clickable-row'; // Add hover effect class
        row.onclick = () => openClientModal(record.id); // Add click event

        let statusClass = '';
        let statusIcon = '';

        if (record.estado === 'OK') {
            statusClass = 'ok';
            statusIcon = '<i data-lucide="check-circle-2" style="width: 16px; height: 16px; margin-right: 6px; vertical-align: text-bottom; stroke-width: 2.5px;"></i>';
        } else if (record.estado === 'EN RIESGO') {
            statusClass = 'risk';
            statusIcon = '<i data-lucide="alert-triangle" style="width: 16px; height: 16px; margin-right: 6px; vertical-align: text-bottom; stroke-width: 2.5px;"></i>';
        }

        row.innerHTML = `
            <td>${record.id}</td>
            <td>${record.nombre}</td>
            <td>${record.ciudad}</td>
            <td>${record.telefono}</td>
            <td>${record.ultimaFecha}</td>
            <td>$${record.montoUltima.toLocaleString('es-CO')}</td>
            <td>${record.frecuencia}</td>
            <td><span class="status-badge ${statusClass}">${statusIcon}${record.estado}</span></td>
        `;
        tbody.appendChild(row);
    });

    // Refresh icons for the newly added rows
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Filter Table
function filterTable(searchTerm) {
    const tbody = document.getElementById('tableBody');
    const rows = tbody.getElementsByTagName('tr');

    for (let row of rows) {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm.toLowerCase())) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    }
}

// Filter by Status
function filterByStatus(status) {
    const tbody = document.getElementById('tableBody');
    const rows = tbody.getElementsByTagName('tr');

    for (let row of rows) {
        if (status === 'all') {
            row.style.display = '';
        } else {
            const statusCell = row.querySelector('.status-badge');
            if (statusCell && statusCell.textContent.trim() === status) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    }
}

// Initialize Charts
function initializeCharts() {
    // Ciudad Chart
    const ciudadCtx = document.getElementById('ciudadChart').getContext('2d');

    // Get default options and hide X-axis labels (city names)
    const ciudadOptions = getChartOptions('$');
    if (ciudadOptions.scales && ciudadOptions.scales.x && ciudadOptions.scales.x.ticks) {
        ciudadOptions.scales.x.ticks.display = false;
    }

    ciudadChart = new Chart(ciudadCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Total Recargas ($)',
                data: [],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderColor: '#3b82f6',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: ciudadOptions
    });

    // Estado Chart
    const estadoCtx = document.getElementById('estadoChart').getContext('2d');
    estadoChart = new Chart(estadoCtx, {
        type: 'doughnut',
        data: {
            labels: ['OK', 'En Riesgo'],
            datasets: [{
                data: [],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: getDoughnutOptions()
    });

    // Mensual Chart
    const mensualCtx = document.getElementById('mensualChart').getContext('2d');
    mensualChart = new Chart(mensualCtx, {
        type: 'bar',
        data: {
            labels: ['Octubre', 'Noviembre', 'Diciembre'],
            datasets: [{
                label: 'Recaudo Mensual',
                data: [],
                backgroundColor: ['#8b5cf6', '#a78bfa', '#c4b5fd'],
                borderRadius: 8,
                borderWidth: 0
            }]
        },
        options: getChartOptions('$')
    });

    // Recargas Chart
    const recargasCtx = document.getElementById('recargasChart').getContext('2d');
    recargasChart = new Chart(recargasCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Monto ($)',
                data: [],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: (() => {
            const opts = getChartOptions('$');
            if (opts.scales && opts.scales.x) {
                opts.scales.x.ticks = { display: false }; // Hide names
            }
            return opts;
        })()
    });
}

// Update Charts
function updateCharts() {
    if (!ciudadChart) {
        initializeCharts();
    }

    const records = dashboardData.records;

    // Ciudad Chart - Sum of 3 months
    const ciudadData = {};
    records.forEach(record => {
        if (record.ciudad) {
            const total = (record.octubre || 0) + (record.noviembre || 0) + (record.diciembre || 0);
            ciudadData[record.ciudad] = (ciudadData[record.ciudad] || 0) + total;
        }
    });

    // Sort by value descending (Mayor a Menor)
    const sortedCities = Object.entries(ciudadData)
        .sort(([, a], [, b]) => b - a);

    ciudadChart.data.labels = sortedCities.map(([city]) => city);
    ciudadChart.data.datasets[0].data = sortedCities.map(([, total]) => total);
    ciudadChart.update();

    // Populate City Filter Dropdown (Sorted by Value)
    const cityFilter = document.getElementById('cityFilter');
    const currentSelection = cityFilter.value;

    // Clear options except first
    while (cityFilter.options.length > 1) {
        cityFilter.remove(1);
    }

    sortedCities.forEach(([ciudad]) => {
        const option = document.createElement('option');
        option.value = ciudad;
        option.textContent = ciudad;
        cityFilter.appendChild(option);
    });

    // Restore selection if valid
    if (Object.keys(ciudadData).includes(currentSelection)) {
        cityFilter.value = currentSelection;
        updateCityFilter(currentSelection); // Update display with current selection
    } else {
        updateCityFilter('all'); // Initialize with total
    }

    // Estado Chart
    const estadoOK = records.filter(r => r.estado === 'OK').length;
    const estadoRiesgo = records.filter(r => r.estado === 'EN RIESGO').length;

    estadoChart.data.datasets[0].data = [estadoOK, estadoRiesgo];
    estadoChart.update();

    // Mensual Chart (Data from KPIs)
    const kpis = dashboardData.kpis;
    mensualChart.data.datasets[0].data = [kpis.totalOctubre, kpis.totalNoviembre, kpis.totalDiciembre];
    mensualChart.update();

    // Recargas Chart - Top 15 clientes
    const topRecargas = records
        .filter(r => r.montoUltima > 0)
        .sort((a, b) => b.montoUltima - a.montoUltima)
        .slice(0, 15);

    recargasChart.data.labels = topRecargas.map(r => r.nombre.substring(0, 20) + '...');
    recargasChart.data.datasets[0].data = topRecargas.map(r => r.montoUltima);

    // Reset point styles (remove highlights)
    const defaultPointRadius = 4;
    const defaultPointColor = '#8b5cf6';
    const highlightPointRadius = 10;
    const highlightPointColor = '#10b981'; // Green for highlight

    recargasChart.data.datasets[0].pointRadius = new Array(topRecargas.length).fill(defaultPointRadius);
    recargasChart.data.datasets[0].pointBackgroundColor = new Array(topRecargas.length).fill(defaultPointColor);

    recargasChart.update();

    // Populate Top Clients Selector
    const clientSelect = document.getElementById('topClientsSelect');
    if (clientSelect) {
        // Save current selection to restore if possible
        const currentSelection = clientSelect.value;

        clientSelect.innerHTML = '<option value="">🔍 Buscar/Seleccionar Cliente...</option>';

        topRecargas.forEach((cliente, index) => {
            const option = document.createElement('option');
            option.value = index; // Use index to map directly to chart data
            option.textContent = `${index + 1}. ${cliente.nombre} - $${cliente.montoUltima.toLocaleString('es-CO')}`;
            clientSelect.appendChild(option);
        });

        // Add Event Listener (remove old one first to avoid duplicates if re-run)
        const newSelect = clientSelect.cloneNode(true);
        clientSelect.parentNode.replaceChild(newSelect, clientSelect);

        newSelect.addEventListener('change', function () {
            const selectedIndex = this.value;

            if (selectedIndex === '') {
                // Reset to default
                recargasChart.data.datasets[0].pointRadius = new Array(topRecargas.length).fill(defaultPointRadius);
                recargasChart.data.datasets[0].pointBackgroundColor = new Array(topRecargas.length).fill(defaultPointColor);
                recargasChart.tooltip.setActiveElements([], { x: 0, y: 0 });
            } else {
                const idx = parseInt(selectedIndex);

                // create highlight arrays
                const radii = new Array(topRecargas.length).fill(defaultPointRadius);
                const colors = new Array(topRecargas.length).fill(defaultPointColor); // default purple

                // Set highlight
                radii[idx] = highlightPointRadius;
                colors[idx] = highlightPointColor;

                recargasChart.data.datasets[0].pointRadius = radii;
                recargasChart.data.datasets[0].pointBackgroundColor = colors;

                // Show Tooltip
                const meta = recargasChart.getDatasetMeta(0);
                const rect = recargasChart.canvas.getBoundingClientRect();
                const point = meta.data[idx];

                if (point) {
                    recargasChart.tooltip.setActiveElements([{ datasetIndex: 0, index: idx }], { x: point.x, y: point.y });
                }
            }
            recargasChart.update();
        });
    }
}

// Chart Options
function getChartOptions(prefix = '') {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: '#cbd5e1',
                    font: { size: 12, weight: '600' }
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#cbd5e1',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function (context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += prefix + context.parsed.y.toLocaleString('es-CO');
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: '#334155',
                    drawBorder: false
                },
                ticks: {
                    color: '#94a3b8',
                    callback: function (value) {
                        return prefix + value.toLocaleString('es-CO');
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#94a3b8'
                }
            }
        }
    };
}

function getDoughnutOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#cbd5e1', // Light gray for visibility on dark background
                    padding: 15,
                    font: { size: 12, weight: '600' },
                    generateLabels: function (chart) {
                        const data = chart.data;
                        if (data.labels.length && data.datasets.length) {
                            const dataset = data.datasets[0];
                            const total = dataset.data.reduce((a, b) => a + b, 0);
                            return data.labels.map((label, i) => {
                                const value = dataset.data[i];
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                return {
                                    text: `${label}: ${value} (${percentage}%)`,
                                    fillStyle: dataset.backgroundColor[i],
                                    fontColor: '#cbd5e1', // Light gray color for text
                                    hidden: false,
                                    index: i
                                };
                            });
                        }
                        return [];
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#cbd5e1',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.parsed;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                        return `${label}: ${value} clientes (${percentage}%)`;
                    }
                }
            }
        }
    };
}

// Update Client Lists by Status
function updateAlerts() {
    // OK Clients List
    const okClientsList = document.getElementById('okClientsList');
    const clientesOK = dashboardData.records.filter(r => r.estado === 'OK');

    if (okClientsList) {
        const badge = document.getElementById('okCountBadge');
        if (badge) badge.textContent = clientesOK.length;

        if (clientesOK.length === 0) {
            okClientsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No hay clientes OK</p>';
        } else {
            okClientsList.innerHTML = '';
            clientesOK.forEach(cliente => {
                const clientItem = document.createElement('div');
                clientItem.className = 'client-item';
                clientItem.style.cursor = 'pointer';
                clientItem.onclick = () => openClientModal(cliente.id);
                clientItem.innerHTML = `
                <div class="client-info">
                    <h4>${cliente.nombre}</h4>
                    <p>${cliente.ciudad} • ${cliente.telefono}</p>
                </div>
                <div class="client-status ok"><i data-lucide="check-circle-2"></i> OK</div>
            `;
                okClientsList.appendChild(clientItem);
            });
        }
    }

    // Risk Clients List
    const riskClientsList = document.getElementById('riskClientsList');
    const clientesRiesgo = dashboardData.records.filter(r => r.estado === 'EN RIESGO');

    if (riskClientsList) {
        document.getElementById('riskCountBadge').textContent = clientesRiesgo.length;

        if (clientesRiesgo.length === 0) {
            riskClientsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No hay clientes en riesgo 🎉</p>';
        } else {
            riskClientsList.innerHTML = '';
            clientesRiesgo.forEach(cliente => {
                const clientItem = document.createElement('div');
                clientItem.className = 'client-item';
                clientItem.style.cursor = 'pointer';
                clientItem.onclick = () => openClientModal(cliente.id);
                clientItem.innerHTML = `
                <div class="client-info">
                    <h4>${cliente.nombre}</h4>
                    <p>${cliente.ciudad} • ${cliente.telefono}</p>
                </div>
                <div class="client-status risk"><i data-lucide="alert-triangle"></i> EN RIESGO</div>
            `;
                riskClientsList.appendChild(clientItem);
            });
        }
    }

    // Re-render icons for dynamic content
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Refresh Data
function refreshData() {
    loadDataFromCSV();
    updateLastUpdateTime();
}

// Update Last Update Time
function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('lastUpdate').textContent = timeString;
}

// Export Data
function exportData() {
    const csv = convertToCSV(dashboardData.records);
    downloadCSV(csv, `dashboard-membresias-${new Date().toISOString().split('T')[0]}.csv`);
    showNotification('ðŸ“¥ Datos exportados correctamente');
}

function convertToCSV(data) {
    const headers = ['ID', 'Cliente', 'Ciudad', 'Contrato', 'Teléfono', 'Última Fecha', 'Monto Última', 'Diciembre', 'Frecuencia', 'Estado'];
    const rows = data.map(record => [
        record.id,
        record.nombre,
        record.ciudad,
        record.contrato,
        record.telefono,
        record.ultimaFecha,
        record.montoUltima,
        record.diciembre,
        record.frecuencia,
        record.estado
    ]);

    const csvContent = [
        headers.join(';'), // Use semicolon for Excel in ES-CO/LATAM
        ...rows.map(row => row.map(cell => `"${cell}"`).join(';'))
    ].join('\n');

    return csvContent;
}

function downloadCSV(csv, filename) {
    // Add BOM (\uFEFF) so Excel opens it with UTF-8 encoding automatically
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Show Loading
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (show) {
        overlay.classList.remove('hidden');
    } else {
        overlay.classList.add('hidden');
    }
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;

    const bgColor = type === 'success'
        ? 'linear-gradient(135deg, #10b981, #059669)'
        : 'linear-gradient(135deg, #ef4444, #dc2626)';

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Update City Filter
function updateCityFilter(ciudad) {
    // 1. Filter Table
    if (ciudad === 'all') {
        filterTable('');
    } else {
        filterTable(ciudad);
    }

    // 2. Highlight Chart Bar and Update Total
    if (ciudadChart) {
        const labels = ciudadChart.data.labels;
        const data = ciudadChart.data.datasets[0].data;
        const defaultColor = 'rgba(59, 130, 246, 0.8)'; // Blue
        const highlightColor = '#f59e0b'; // Amber/Orange for highlight
        const mutedColor = 'rgba(59, 130, 246, 0.3)'; // Faded blue

        let selectedTotal = 0;
        let selectedLabel = "Total";

        const newColors = labels.map((label, index) => {
            if (ciudad === 'all') {
                selectedTotal += data[index];
                return defaultColor;
            }
            if (label === ciudad) {
                selectedTotal = data[index];
                selectedLabel = label;
                return highlightColor;
            }
            return mutedColor;
        });

        // Update Total Display in Header
        const totalDisplay = document.getElementById('cityTotalDisplay');
        if (totalDisplay) {
            totalDisplay.textContent = `$${selectedTotal.toLocaleString('es-CO', { maximumFractionDigits: 0 })}`;
        }

        ciudadChart.data.datasets[0].backgroundColor = newColors;

        // Also update border colors for better visibility
        ciudadChart.data.datasets[0].borderColor = labels.map(label => {
            if (ciudad === 'all') return '#3b82f6';
            return label === ciudad ? '#d97706' : '#1e3a8a';
        });

        ciudadChart.update();
    }
}

// Toggle Client List (Collapsible)
let clientListExpanded = true;

function toggleClientList() {
    const content = document.getElementById('clientListContent');
    const icon = document.getElementById('clientListToggleIcon');

    clientListExpanded = !clientListExpanded;

    if (clientListExpanded) {
        content.style.maxHeight = '500px';
        content.style.overflow = 'auto';
        icon.style.transform = 'rotate(0deg)';
    } else {
        content.style.maxHeight = '0px';
        content.style.overflow = 'hidden';
        icon.style.transform = 'rotate(-90deg)';
    }

    // Refresh icons
    if (window.lucide) {
        lucide.createIcons();
    }
}

// --- Client Detail Modal Logic ---

let clientDetailChartInstance = null;

function openClientModal(clientId) {
    const client = dashboardData.records.find(r => r.id === String(clientId));
    if (!client) return;

    // Populate Info
    document.getElementById('modalClientName').textContent = client.nombre;
    document.getElementById('modalClientCity').textContent = client.ciudad;

    // Status Badge
    const statusEl = document.getElementById('modalClientStatus');
    statusEl.textContent = client.estado;
    statusEl.className = `status-badge ${client.estado === 'OK' ? 'ok' : 'risk'}`;

    // Details
    document.getElementById('modalLastDate').textContent = client.ultimaFecha;
    document.getElementById('modalLastAmount').textContent = '$' + client.montoUltima.toLocaleString('es-CO');
    document.getElementById('modalFreq').textContent = client.frecuencia;
    document.getElementById('modalPhone').textContent = client.telefono;

    // Show Modal
    const modal = document.getElementById('clientModal');
    modal.classList.remove('hidden');
    // Trigger reflow to enable transition
    void modal.offsetWidth;
    modal.classList.add('active');

    // Render Chart
    renderClientChart(client);
}

function closeClientModal() {
    const modal = document.getElementById('clientModal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// Close on click outside
document.getElementById('clientModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeClientModal();
    }
});

function renderClientChart(client) {
    const ctx = document.getElementById('clientDetailChart').getContext('2d');

    if (clientDetailChartInstance) {
        clientDetailChartInstance.destroy();
    }

    clientDetailChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Octubre', 'Noviembre', 'Diciembre'],
            datasets: [{
                label: 'Monto Recargas',
                data: [client.octubre || 0, client.noviembre || 0, client.diciembre || 0],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.7)', // Blue
                    'rgba(16, 185, 129, 0.7)', // Green
                    'rgba(139, 92, 246, 0.7)'  // Purple
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(139, 92, 246, 1)'
                ],
                borderWidth: 1,
                borderRadius: 8,
                barPercentage: 0.6,
                categoryPercentage: 0.8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: {
                    top: 10,
                    bottom: 0
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#f1f5f9',
                    bodyColor: '#cbd5e1',
                    callbacks: {
                        label: function (context) {
                            return '$' + context.parsed.y.toLocaleString('es-CO');
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#334155' },
                    ticks: {
                        color: '#94a3b8',
                        callback: function (value) {
                            return '$' + value.toLocaleString('es-CO');
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#cbd5e1' }
                }
            }
        }
    });
}

