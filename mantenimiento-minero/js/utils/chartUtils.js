class ChartUtils {
    static createStatusChart(canvasId, requests) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;
        
        ctx = ctx.getContext('2d');
        
        // Destruir gráfico existente si lo hay
        if (window.statusChartInstance) {
            window.statusChartInstance.destroy();
        }
        
        window.statusChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Pendiente', 'En Progreso', 'Cerrada'],
                datasets: [{
                    label: 'Solicitudes',
                    data: [
                        requests.filter(r => r.status === 'Pendiente').length,
                        requests.filter(r => r.status === 'En Progreso').length,
                        requests.filter(r => r.status === 'Cerrada').length
                    ],
                    backgroundColor: [
                        'rgba(255, 206, 86, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(75, 192, 192, 0.7)'
                    ],
                    borderColor: [
                        'rgb(255, 206, 86)',
                        'rgb(54, 162, 235)',
                        'rgb(75, 192, 192)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        }
                    }
                }
            }
        });
    }

    static createClassChart(canvasId, requests) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;
        
        ctx = ctx.getContext('2d');
        
        // Destruir gráfico existente si lo hay
        if (window.classChartInstance) {
            window.classChartInstance.destroy();
        }
        
        const classCounts = {
            'Pesado': requests.filter(r => r.vehicleClass === 'Pesado').length,
            'Semipesado': requests.filter(r => r.vehicleClass === 'Semipesado').length,
            'Ligero': requests.filter(r => r.vehicleClass === 'Ligero').length
        };
        
        window.classChartInstance = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(classCounts),
                datasets: [{
                    data: Object.values(classCounts),
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(255, 206, 86, 0.7)'
                    ],
                    borderColor: [
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)',
                        'rgb(255, 206, 86)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true
            }
        });
    }
}