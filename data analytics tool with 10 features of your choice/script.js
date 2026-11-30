// ==========================================
// Data Analytics Dashboard - Core Logic
// ==========================================

// Global State
let rawData = [];
let columns = [];
let filteredData = [];
let currentPage = 1;
const rowsPerPage = 50;
let sortCol = null;
let sortAsc = true;

// Chart Instances
let barChartInst = null;
let pieChartInst = null;
let lineChartInst = null;

// DOM Elements
const fileInput = document.getElementById('file-input');
const fileStatus = document.getElementById('file-status');
const globalSearch = document.getElementById('global-search');
const exportBtn = document.getElementById('export-btn');
const themeToggle = document.getElementById('theme-toggle');

const dashboardGrid = document.getElementById('dashboard-grid');
const emptyState = document.getElementById('empty-state');

// Stats Elements
const statRows = document.getElementById('stat-rows');
const statCols = document.getElementById('stat-cols');
const statNumCols = document.getElementById('stat-num-cols');
const statCatCols = document.getElementById('stat-cat-cols');
const statMissing = document.getElementById('stat-missing');

// Table Elements
const tableHead = document.getElementById('table-head');
const tableBody = document.getElementById('table-body');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageInfo = document.getElementById('page-info');

// Chart Selects
const barColSelect = document.getElementById('bar-col-select');
const pieColSelect = document.getElementById('pie-col-select');
const lineColSelect = document.getElementById('line-col-select');

// ==========================================
// 10. Theme Toggle
// ==========================================
themeToggle.addEventListener('click', () => {
    const htmlEl = document.documentElement;
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    
    // Update chart colors if data exists
    if (rawData.length > 0) {
        updateCharts();
    }
});

// Helper for chart colors based on theme
function getChartColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
        textColor: isDark ? '#94a3b8' : '#64748b',
        gridColor: isDark ? '#334155' : '#e2e8f0',
        accents: [
            '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
            '#ec4899', '#06b6d4', '#84cc16', '#6366f1', '#f43f5e'
        ]
    };
}

Chart.defaults.font.family = "'Inter', sans-serif";

// ==========================================
// 1. Data Import (PapaParse)
// ==========================================
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    fileStatus.textContent = `Loading ${file.name}...`;

    Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: function(results) {
            rawData = results.data;
            columns = results.meta.fields;
            filteredData = [...rawData];
            
            fileStatus.textContent = `Loaded ${file.name} successfully.`;
            dashboardGrid.classList.remove('hidden');
            emptyState.classList.add('hidden');
            exportBtn.disabled = false;
            
            currentPage = 1;
            sortCol = null;
            
            initDashboard();
        },
        error: function(error) {
            fileStatus.textContent = `Error: ${error.message}`;
            console.error(error);
        }
    });
});

// ==========================================
// Dashboard Initialization
// ==========================================
function initDashboard() {
    updateSummaryStats();
    populateSelects();
    renderTable();
    updateCharts();
}

// ==========================================
// 5. Summary Statistics
// ==========================================
function updateSummaryStats() {
    statRows.textContent = filteredData.length;
    statCols.textContent = columns.length;
    
    if (filteredData.length === 0) {
        statNumCols.textContent = '0';
        statCatCols.textContent = '0';
        statMissing.textContent = '0';
        return;
    }

    let numColsCount = 0;
    let catColsCount = 0;
    let missingCount = 0;

    // Check first few rows to guess type
    columns.forEach(col => {
        let isNumeric = false;
        // Check up to 10 rows
        for(let i = 0; i < Math.min(10, filteredData.length); i++) {
            if (typeof filteredData[i][col] === 'number') {
                isNumeric = true;
                break;
            }
        }
        if (isNumeric) numColsCount++;
        else catColsCount++;
        
        // Count missing
        filteredData.forEach(row => {
            if (row[col] === null || row[col] === '' || row[col] === undefined) {
                missingCount++;
            }
        });
    });

    statNumCols.textContent = numColsCount;
    statCatCols.textContent = catColsCount;
    statMissing.textContent = missingCount;
}

// ==========================================
// 4. Global Search/Filtering
// ==========================================
globalSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    
    if (!query) {
        filteredData = [...rawData];
    } else {
        filteredData = rawData.filter(row => {
            return columns.some(col => {
                const val = row[col];
                if (val === null || val === undefined) return false;
                return String(val).toLowerCase().includes(query);
            });
        });
    }
    
    currentPage = 1;
    if (sortCol) applySort();
    else {
        renderTable();
        updateSummaryStats();
        updateCharts();
    }
});

// ==========================================
// 2 & 3. Data Table (Sorting & Pagination)
// ==========================================
function renderTable() {
    // Header
    tableHead.innerHTML = '';
    const trHead = document.createElement('tr');
    columns.forEach(col => {
        const th = document.createElement('th');
        let icon = '';
        if (sortCol === col) {
            icon = sortAsc ? ' ↑' : ' ↓';
        }
        th.textContent = col + icon;
        th.addEventListener('click', () => handleSort(col));
        trHead.appendChild(th);
    });
    tableHead.appendChild(trHead);

    // Body (Pagination)
    tableBody.innerHTML = '';
    const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;
    
    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;

    const startIdx = (currentPage - 1) * rowsPerPage;
    const endIdx = startIdx + rowsPerPage;
    const pageData = filteredData.slice(startIdx, endIdx);

    pageData.forEach(row => {
        const tr = document.createElement('tr');
        columns.forEach(col => {
            const td = document.createElement('td');
            const val = row[col];
            td.textContent = (val !== null && val !== undefined) ? val : '';
            tr.appendChild(td);
        });
        tableBody.appendChild(tr);
    });
}

function handleSort(col) {
    if (sortCol === col) {
        sortAsc = !sortAsc;
    } else {
        sortCol = col;
        sortAsc = true;
    }
    applySort();
}

function applySort() {
    if (!sortCol) return;
    
    filteredData.sort((a, b) => {
        let valA = a[sortCol];
        let valB = b[sortCol];
        
        // Handle nulls
        if (valA === null || valA === undefined) valA = '';
        if (valB === null || valB === undefined) valB = '';

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortAsc ? -1 : 1;
        if (valA > valB) return sortAsc ? 1 : -1;
        return 0;
    });

    renderTable();
}

prevPageBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
});

nextPageBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
    }
});

// ==========================================
// Charts Section (Features 6, 7, 8)
// ==========================================
function populateSelects() {
    barColSelect.innerHTML = '';
    pieColSelect.innerHTML = '';
    lineColSelect.innerHTML = '';

    columns.forEach((col, i) => {
        barColSelect.add(new Option(col, col, false, i === 0));
        pieColSelect.add(new Option(col, col, false, i === 0));
        lineColSelect.add(new Option(col, col, false, i === Math.min(1, columns.length-1)));
    });

    barColSelect.addEventListener('change', updateBarChart);
    pieColSelect.addEventListener('change', updatePieChart);
    lineColSelect.addEventListener('change', updateLineChart);
}

function updateCharts() {
    updateBarChart();
    updatePieChart();
    updateLineChart();
}

// 6. Bar Chart
function updateBarChart() {
    const col = barColSelect.value;
    if (!col) return;

    // Count frequencies (top 15)
    const counts = {};
    filteredData.forEach(row => {
        let val = row[col];
        if(val === null || val === undefined) val = 'Unknown';
        counts[val] = (counts[val] || 0) + 1;
    });

    // Sort by freq
    const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 15);
    const labels = sorted.map(i => i[0]);
    const data = sorted.map(i => i[1]);

    const colors = getChartColors();

    if (barChartInst) barChartInst.destroy();
    const ctx = document.getElementById('barChart').getContext('2d');
    barChartInst = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: `Count by ${col}`,
                data,
                backgroundColor: colors.accents[0],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: colors.textColor } }
            },
            scales: {
                x: { ticks: { color: colors.textColor }, grid: { color: colors.gridColor } },
                y: { ticks: { color: colors.textColor }, grid: { color: colors.gridColor } }
            }
        }
    });
}

// 8. Pie Chart
function updatePieChart() {
    const col = pieColSelect.value;
    if (!col) return;

    // Count frequencies (top 10 + others)
    const counts = {};
    filteredData.forEach(row => {
        let val = row[col];
        if(val === null || val === undefined) val = 'Unknown';
        counts[val] = (counts[val] || 0) + 1;
    });

    const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]);
    let top = sorted.slice(0, 10);
    let others = sorted.slice(10).reduce((acc, curr) => acc + curr[1], 0);
    
    if (others > 0) {
        top.push(['Others', others]);
    }

    const labels = top.map(i => i[0]);
    const data = top.map(i => i[1]);
    const colors = getChartColors();

    if (pieChartInst) pieChartInst.destroy();
    const ctx = document.getElementById('pieChart').getContext('2d');
    pieChartInst = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: colors.accents,
                borderWidth: 2,
                borderColor: document.documentElement.getAttribute('data-theme') === 'dark' ? '#1e293b' : '#ffffff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'right', labels: { color: colors.textColor } }
            }
        }
    });
}

// 7. Line Chart
function updateLineChart() {
    const col = lineColSelect.value;
    if (!col) return;

    // Plot values against row index (limit to 100 points for performance)
    const limit = Math.min(filteredData.length, 100);
    const step = Math.ceil(filteredData.length / limit);
    
    const labels = [];
    const data = [];
    
    for (let i = 0; i < filteredData.length; i += step) {
        labels.push(`Row ${i+1}`);
        let val = filteredData[i][col];
        // Ensure numeric for line chart
        if (typeof val !== 'number') val = parseFloat(val);
        if (isNaN(val)) val = 0;
        data.push(val);
    }

    const colors = getChartColors();

    if (lineChartInst) lineChartInst.destroy();
    const ctx = document.getElementById('lineChart').getContext('2d');
    lineChartInst = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: `Value of ${col} (Sampled)`,
                data,
                borderColor: colors.accents[1],
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.3,
                pointRadius: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: colors.textColor } }
            },
            scales: {
                x: { ticks: { color: colors.textColor, maxTicksLimit: 10 }, grid: { color: colors.gridColor } },
                y: { ticks: { color: colors.textColor }, grid: { color: colors.gridColor } }
            }
        }
    });
}

// ==========================================
// 9. Data Export
// ==========================================
exportBtn.addEventListener('click', () => {
    if (filteredData.length === 0) return;
    
    const csv = Papa.unparse(filteredData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'omni_data_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});
