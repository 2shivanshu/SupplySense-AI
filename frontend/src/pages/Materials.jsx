import { useState } from 'react';

const Materials = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [status, setStatus] = useState('All Status');

  const materials = [
    { name: 'Galvanized Steel Towers', category: 'Tower Components', stock: '245 Units', reorder: '50 Units', cost: '₹15,000', supplier: 'Steel Dynamics Inc.', status: 'In Stock', date: '2024-01-15' },
    { name: 'ACSR Conductor Cable', category: 'Transmission Line', stock: '12.5 km', reorder: '20 km', cost: '₹8,500', supplier: 'Southwire Co.', status: 'Low Stock', date: '2024-01-14' },
    { name: 'Porcelain Insulators', category: 'Sub-station Fittings', stock: '1250 Units', reorder: '500 Units', cost: '₹125', supplier: 'ABB Ltd.', status: 'In Stock', date: '2024-01-13' },
    { name: 'Concrete Mix', category: 'Foundation Materials', stock: '0 m³', reorder: '100 m³', cost: '₹95', supplier: 'UltraTech', status: 'Out of Stock', date: '2024-01-12' },
    { name: 'Hardware & Fittings', category: 'Accessories', stock: '850 Units', reorder: '200 Units', cost: '₹50', supplier: 'Fasteners Inc.', status: 'In Stock', date: '2024-01-11' }
  ];

  const filteredMaterials = materials.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All Categories' || m.category === category;
    const matchesStatus = status === 'All Status' || m.status === status;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="fade-in">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-grow">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search materials by name..."
              className="w-full md:w-72 px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 sm:text-sm"
            />
          </div>
          <div className="flex items-center gap-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
            >
              <option>All Categories</option>
              <option>Tower Components</option>
              <option>Transmission Line</option>
              <option>Sub-station Fittings</option>
              <option>Foundation Materials</option>
            </select>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-md border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
            >
              <option>All Status</option>
              <option>In Stock</option>
              <option>Low Stock</option>
              <option>Out of Stock</option>
            </select>
            <button className="bg-slate-800 text-white py-2 px-4 rounded-md hover:bg-slate-900 font-semibold">Add Material</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.map((material, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-lg font-semibold text-slate-800">{material.name}</h4>
                <p className="text-sm text-slate-500">{material.category}</p>
              </div>
              <span className={`status-badge status-${material.status.toLowerCase().replace(' ', '-')}`}>
                {material.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm my-4 flex-grow">
              <div><p className="text-slate-500">Current Stock:</p><p className="font-medium text-slate-700">{material.stock}</p></div>
              <div><p className="text-slate-500">Reorder Level:</p><p className="font-medium text-slate-700">{material.reorder}</p></div>
              <div><p className="text-slate-500">Unit Cost:</p><p className="font-medium text-slate-700">{material.cost}</p></div>
              <div><p className="text-slate-500">Supplier:</p><p className="font-medium text-slate-700">{material.supplier}</p></div>
            </div>
            <div className="text-xs text-slate-400 mt-2">Last Updated: {material.date}</div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-slate-200 text-slate-800 py-2 px-4 rounded-md hover:bg-slate-300 font-semibold text-sm">Edit</button>
              <button className="flex-1 bg-teal-100 text-teal-800 py-2 px-4 rounded-md hover:bg-teal-200 font-semibold text-sm">Reorder</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Materials;

