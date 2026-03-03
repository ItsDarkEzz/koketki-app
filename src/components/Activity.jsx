import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
} from 'chart.js';
import styles from './Activity.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function Activity() {
  const [isOpen, setIsOpen] = useState(false);

  const data = {
    labels: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
    datasets: [
      {
        label: 'Messages per Hour',
        data: [120, 190, 150, 280, 450, 680, 900],
        borderColor: '#D24CFF',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, 'rgba(210, 76, 255, 0.6)');
          gradient.addColorStop(1, 'rgba(210, 76, 255, 0)');
          return gradient;
        },
        borderWidth: 3,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#D24CFF',
        pointRadius: 6,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(20, 0, 30, 0.9)',
        titleColor: '#fff',
        bodyColor: '#D24CFF',
        borderColor: 'rgba(210, 76, 255, 0.3)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: 'rgba(255, 255, 255, 0.5)' },
      },
      x: {
        grid: { display: false },
        ticks: { color: 'rgba(255, 255, 255, 0.5)' },
      },
    },
  };

  return (
    <section id="activity">
      <h2
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
      >
        Активность Чата
        <span style={{
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          fontSize: '1.5rem'
        }}>
          ▼
        </span>
      </h2>

      <div
        style={{
          display: isOpen ? 'block' : 'none',
          animation: isOpen ? 'fadeIn 0.3s ease-out' : 'none'
        }}
      >
        <div className="glass-card">
          <div className={styles.chartWrapper}>
            <Line data={data} options={options} />
          </div>
        </div>
      </div>
    </section>
  );
}