import { useMemo } from 'react'
import { Bar, Pie } from 'react-chartjs-2'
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
          backgroundColor: ['#4f86c6', '#c64f4f', '#4fc66e', '#c6c64f'],
        },
      ],
    }),
    [],
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <h2>{name}</h2>
      <Pie
        data={data}
        options={{
          layout:{
            padding: 16,
          },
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
          backgroundColor: ['#aa22aa', '#22aa22', '#2222aa', '#aaaa22'],
        },
      ],
    }),
    [],
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <h2>{name}</h2>
      <Pie
        data={data}
        options={{
          layout:{
            padding: 16
          },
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
          backgroundColor: ['#22aa22', '#aa22aa', '#2222aa', '#aaaa22'],
        },
      ],
    }),
    [],
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <h2>{name}</h2>
      <Pie
        data={data}
        options={{
          layout:{
            padding: 16,
          },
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
