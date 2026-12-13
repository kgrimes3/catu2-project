function StatBlock({ label, value }) {
  return (
    <div style={{ backgroundColor: '#f5f5f5', color: '#000', padding: '16px', borderRadius: '8px' }}> 
        <h3>{label}</h3>
        <p>{value}</p>
    </div>
    )
}

export { StatBlock }