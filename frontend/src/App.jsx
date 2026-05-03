import React, { useState } from 'react';
import './App.css';
import ChartDisplay from './components/ChartDisplay';

function App() {
  const [data, setData] = useState([{ category: '', value: '' }]); // kategori dan nilai
  const [chartType, setChartType] = useState('bar');
  const chartRef = React.useRef();

  const handleChange = (index, field, value) => {
    const newData = [...data];
    newData[index][field] = value;
    setData(newData);
  };

  const addRow = () => {
    setData([...data, { category: '', value: '' }]);
  };

  const removeRow = (index) => {
    setData(data.filter((_, i) => i !== index));
  };

  const handleChartTypeChange = (e) => {
    setChartType(e.target.value);
  };

  return (
    <div className="App">
      <h1>Visualisasi Data Siswa</h1>
      <div className="controls">
        <label>
          Jenis grafik:
          <select value={chartType} onChange={handleChartTypeChange}>
            <option value="bar">Batang</option>
            <option value="line">Garis</option>
            <option value="pie">Lingkaran</option>
          </select>
        </label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Kategori</th>
            <th>Nilai</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>
                <input
                  type="text"
                  value={row.category}
                  onChange={(e) => handleChange(idx, 'category', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={row.value}
                  onChange={(e) => handleChange(idx, 'value', e.target.value)}
                />
              </td>
              <td>
                <button onClick={() => removeRow(idx)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={addRow}>Tambah Baris</button>
      <button onClick={() => setData([{ category: 'Contoh A', value: 10 },{ category: 'Contoh B', value: 20 },{ category: 'Contoh C', value: 30 }])} style={{ marginLeft: '1rem' }}>
        Muat Data Contoh
      </button>
      <div style={{ marginTop: '2rem' }}>
        <ChartDisplay
          ref={chartRef}
          data={data}
          type={chartType}
          options={{
            responsive: true,
            plugins: {
              legend: { position: 'top' },
              title: { display: true, text: 'Grafik Data Siswa' },
            },
          }}
        />
        <div style={{ marginTop: '1rem' }}>
          <button onClick={() => {
            if (chartRef.current) {
              const url = chartRef.current.toBase64Image();
              const link = document.createElement('a');
              link.href = url;
              link.download = 'chart.png';
              link.click();
            }
          }}>Download Gambar</button>
          <button onClick={async () => {
            if (chartRef.current) {
              const url = chartRef.current.toBase64Image();
              const res = await fetch(url);
              const blob = await res.blob();
              try {
                await navigator.clipboard.write([
                  new window.ClipboardItem({ [blob.type]: blob })
                ]);
                alert('Grafik disalin ke clipboard');
              } catch (err) {
                alert('Salin gagal: ' + err.message);
              }
            }
          }} style={{ marginLeft: '1rem' }}>Salin ke Clipboard</button>
        </div>
      </div>
    </div>
  );
}

export default App;
