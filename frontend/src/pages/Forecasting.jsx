import { useState, useRef, useEffect } from 'react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const Forecasting = () => {
  const [formData, setFormData] = useState({
    budget: '',
    location: 'Southern Region',
    towerType: 'Distribution Tower',
    substationType: 'Not Applicable',
    forecastPeriod: '1 Year',
    taxRate: 18
  });
  const [showBreakdown, setShowBreakdown] = useState(false);
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowBreakdown(true);
    generateChart();
  };

  const generateChart = () => {
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = chartRef.current?.getContext('2d');
    if (!ctx) return;

    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
          {
            label: 'Demand Forecast',
            data: [120, 190, 300, 500, 200, 300, 450, 600, 550, 400, 350, 280],
            borderColor: '#4cc9f0',
            backgroundColor: 'rgba(76, 201, 240, 0.1)',
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  };

  const materials = [
    { name: 'Structural Steel', category: 'Tower Components', quantity: '8,400', unit: 'Metric Tons', confidence: '90%', unitCost: 15000 },
    { name: 'Conductor Cable', category: 'Transmission Line', quantity: '4,550', unit: 'Kilometers', confidence: '94%', unitCost: 8500 },
    { name: 'Insulators', category: 'Sub-station Fittings', quantity: '66,500', unit: 'Units', confidence: '92%', unitCost: 125 },
    { name: 'Concrete', category: 'Foundation Materials', quantity: '315', unit: 'Cubic Meters', confidence: '87%', unitCost: 95 },
    { name: 'Hardware & Fittings', category: 'Accessories', quantity: '17,500', unit: 'Units', confidence: '89%', unitCost: 50 }
  ];

  const calculateCost = (quantity, unitCost) => {
    return (parseFloat(quantity.replace(/,/g, '')) * unitCost).toLocaleString('en-IN');
  };

  const subtotal = materials.reduce((sum, m) => sum + parseFloat(m.quantity.replace(/,/g, '')) * m.unitCost, 0);
  const taxes = subtotal * (formData.taxRate / 100);
  const total = subtotal + taxes;

  return (
    <div className="fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-1">Generate New Forecast</h3>
        <p className="text-sm text-slate-500">Use historical data and project parameters to predict future material needs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-1">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Forecast Parameters</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-slate-700">Project Budget (₹ Crores)</label>
              <input
                type="number"
                id="budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                placeholder="e.g., 100"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-700">Project Location</label>
              <select
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              >
                <option>Northern Region</option>
                <option>Southern Region</option>
                <option>Eastern Region</option>
                <option>Western Region</option>
                <option>North-Eastern Region</option>
              </select>
            </div>
            <div>
              <label htmlFor="tower-type" className="block text-sm font-medium text-slate-700">Tower Type</label>
              <select
                id="tower-type"
                value={formData.towerType}
                onChange={(e) => setFormData({ ...formData, towerType: e.target.value })}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              >
                <option>Transmission Tower</option>
                <option>Distribution Tower</option>
                <option>Sub-station Tower</option>
                <option>Monopole Tower</option>
              </select>
            </div>
            <div>
              <label htmlFor="substation-type" className="block text-sm font-medium text-slate-700">Sub-station Type</label>
              <select
                id="substation-type"
                value={formData.substationType}
                onChange={(e) => setFormData({ ...formData, substationType: e.target.value })}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              >
                <option>Not Applicable</option>
                <option>AIS (Air Insulated)</option>
                <option>GIS (Gas Insulated)</option>
                <option>Hybrid</option>
              </select>
            </div>
            <div>
              <label htmlFor="forecast-period" className="block text-sm font-medium text-slate-700">Forecast Period</label>
              <select
                id="forecast-period"
                value={formData.forecastPeriod}
                onChange={(e) => setFormData({ ...formData, forecastPeriod: e.target.value })}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              >
                <option>6 Months</option>
                <option>1 Year</option>
                <option>2 Years</option>
              </select>
            </div>
            <div>
              <label htmlFor="tax-rate" className="block text-sm font-medium text-slate-700">Applicable Tax Rate (%)</label>
              <input
                type="number"
                id="tax-rate"
                value={formData.taxRate}
                onChange={(e) => setFormData({ ...formData, taxRate: parseFloat(e.target.value) })}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              />
            </div>
            <button type="submit" className="w-full bg-slate-800 text-white py-2.5 px-4 rounded-md hover:bg-slate-900 font-semibold transition-colors">
              Generate Forecast
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Demand Forecast Chart</h3>
          <div className="h-96">
            {showBreakdown ? (
              <canvas ref={chartRef}></canvas>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
                <p className="text-slate-500">No chart data available</p>
                <p className="text-sm">Generate a forecast to see demand trends</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showBreakdown && (
        <div className="mt-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Forecasted Material Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Material</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Unit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Confidence</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Estimated Cost (₹)</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {materials.map((material, idx) => (
                  <tr key={idx}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{material.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{material.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{material.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{material.unit}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-teal-600 font-semibold">{material.confidence}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-semibold text-right">₹{calculateCost(material.quantity, material.unitCost)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50">
                  <td colSpan="5" className="px-6 py-3 text-right text-sm font-semibold text-slate-700">Sub-total</td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-900 font-bold text-right">₹{subtotal.toLocaleString('en-IN')}</td>
                </tr>
                <tr className="bg-slate-50">
                  <td colSpan="5" className="px-6 py-3 text-right text-sm font-semibold text-slate-700">Taxes</td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-900 font-bold text-right">₹{taxes.toLocaleString('en-IN')}</td>
                </tr>
                <tr className="bg-slate-100">
                  <td colSpan="5" className="px-6 py-3 text-right text-md font-semibold text-slate-800">Total Estimated Cost</td>
                  <td className="px-6 py-3 whitespace-nowrap text-md text-slate-900 font-bold text-right">₹{total.toLocaleString('en-IN')}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Forecasting;

