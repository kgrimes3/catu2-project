import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import 'chart.js/auto'

const equipment_types = [
  'Laptops',
  'Desktops',
  'Tablets',
  'Smartphones',
]

function EquipmentBarChart({ name }) {
  const data = useMemo(
    () => ({
      labels: equipment_types,
      datasets: [
        {
          label: 'Equipment data',
          data: [10, 5, 2, 1],
          backgroundColor: '#4f86c6',
        },
      ],
    }),
    [],
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <h2>{name}</h2>
      <Bar
        data={data}
        options={{
          maintainAspectRatio: false,
          responsive: true,
        }}
      />
    </div>
  )
}

function SoftwareBarChart({ name }) {
  const data = useMemo(
    () => ({
      labels: ['Enterprise', 'Productivity', 'Database', 'Development'],
      datasets: [
        {
          label: 'Software data',
          data: [15, 10, 5, 2],
          backgroundColor: '#aa22aa',
        },
      ],
    }),
    [],
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <h2>{name}</h2>
      <Bar
        data={data}
        options={{
          maintainAspectRatio: false,
          responsive: true,
        }}
      />
    </div>
  )
}

function DepartmentBarChart({ name }) {
  const data = useMemo(
    () => ({
      labels: ['IT', 'HR', 'Finance', 'Marketing'],
      datasets: [
        {
          label: 'Department data',
          data: [20, 15, 10, 5],
          backgroundColor: '#22aa22',
        },
      ],
    }),
    [],
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <h2>{name}</h2>
      <Bar
        data={data}
        options={{
          maintainAspectRatio: false,
          responsive: true,
        }}
      />
    </div>
  )
}

export { SoftwareBarChart }
export { EquipmentBarChart }
export { DepartmentBarChart }
