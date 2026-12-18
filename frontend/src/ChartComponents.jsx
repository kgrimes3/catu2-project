import { useMemo } from 'react'
import { Bar, Pie, Line, Chart } from 'react-chartjs-2'
import 'chart.js/auto'
import { HiArrowUp, HiArrowDown } from "react-icons/hi";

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
      <h2>{name} <HiArrowUp color="#00dd00" style={{ boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)' }}/> </h2> 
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
      <h2>{name} <HiArrowDown color="#dd0000" style={{ boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)' }}/> </h2>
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

function RevenueLineChart(){
  const data = useMemo(
    () =>  ({
      labels: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      datasets:[
        {
          label: "Revenue",
          data: [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048],
          fill: false,
          borderColor: 'rgb(75, 192, 192)',
          tension: 0.1
        },
        {
          label: "Costs",
          data: [2048, 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1],
          fill: false,
          borderColor: 'rgb(192, 75, 75)',
          tension: 0.1
        }
      ]
    })
  )

  return (
    <div style={{ backgroundColor: '#f0f0f0', height: '360px', padding: '16px' }}>
      <Line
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
export { RevenueLineChart }