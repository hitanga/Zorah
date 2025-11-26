import React, { useState } from 'react';
import { useApp } from '../context';
import { Button, Input, Modal, Badge } from '../components/UI';
import { Product } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Edit, Trash, Plus } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { products, orders } = useApp();
  
  // Mock data for charts
  const data = [
    { name: 'Mon', sales: 400 },
    { name: 'Tue', sales: 300 },
    { name: 'Wed', sales: 600 },
    { name: 'Thu', sales: 200 },
    { name: 'Fri', sales: 900 },
    { name: 'Sat', sales: 1200 },
    { name: 'Sun', sales: 800 },
  ];

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0) + 12500; // + Mock existing revenue
  const totalOrders = orders.length + 150;

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
             <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
             <p className="text-3xl font-bold dark:text-white mt-2">${totalRevenue.toFixed(2)}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
             <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
             <p className="text-3xl font-bold dark:text-white mt-2">{totalOrders}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
             <h3 className="text-gray-500 text-sm font-medium">Products</h3>
             <p className="text-3xl font-bold dark:text-white mt-2">{products.length}</p>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm h-80">
             <h3 className="font-bold mb-4 dark:text-white">Sales Overview</h3>
             <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                   <XAxis dataKey="name" stroke="#888" />
                   <YAxis stroke="#888" />
                   <Tooltip />
                   <Line type="monotone" dataKey="sales" stroke="#ec4899" strokeWidth={2} />
                </LineChart>
             </ResponsiveContainer>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm h-80">
             <h3 className="font-bold mb-4 dark:text-white">Visitors</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                   <XAxis dataKey="name" stroke="#888" />
                   <YAxis stroke="#888" />
                   <Tooltip cursor={{fill: 'transparent'}}/>
                   <Bar dataKey="sales" fill="#8884d8" radius={[4, 4, 0, 0]} />
                </BarChart>
             </ResponsiveContainer>
          </div>
       </div>
    </div>
  );
};

export const AdminProducts: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = {
        ...editingProduct,
        price: Number(editingProduct.price),
        sizes: typeof editingProduct.sizes === 'string' ? (editingProduct.sizes as string).split(',') : editingProduct.sizes || [],
        colors: typeof editingProduct.colors === 'string' ? (editingProduct.colors as string).split(',') : editingProduct.colors || [],
        images: [editingProduct.image || ''], // simplified
    } as Product;

    if (editingProduct.id) {
       updateProduct(prod);
    } else {
       addProduct({ ...prod, id: Date.now().toString() });
    }
    setIsModalOpen(false);
  };

  const openEdit = (p: Product) => {
     setEditingProduct(p);
     setIsModalOpen(true);
  };

  const openNew = () => {
     setEditingProduct({
        name: '', price: 0, category: '', description: '', image: '', sizes: [], colors: []
     });
     setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Products</h1>
        <Button onClick={openNew} icon={Plus}>Add Product</Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-700">
               <tr>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Name</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Price</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Category</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
               {products.map(p => (
                 <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-750">
                    <td className="px-6 py-4 flex items-center">
                       <img src={p.image} alt="" className="h-10 w-10 rounded-full object-cover mr-3"/>
                       <span className="font-medium text-gray-900 dark:text-white">{p.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-300">${p.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-300">{p.category}</td>
                    <td className="px-6 py-4 flex space-x-2">
                       <button onClick={() => openEdit(p)} className="text-blue-600 hover:text-blue-900"><Edit size={18} /></button>
                       <button onClick={() => deleteProduct(p.id)} className="text-red-600 hover:text-red-900"><Trash size={18} /></button>
                    </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingProduct.id ? "Edit Product" : "New Product"}>
         <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Name" value={editingProduct.name || ''} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} required />
            <div className="grid grid-cols-2 gap-4">
               <Input label="Price" type="number" value={editingProduct.price || 0} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} required />
               <Input label="Category" value={editingProduct.category || ''} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})} required />
            </div>
            <Input label="Image URL" value={editingProduct.image || ''} onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} required />
            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
               <textarea className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600" rows={3} value={editingProduct.description || ''} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}></textarea>
            </div>
            <Input label="Sizes (comma separated)" value={Array.isArray(editingProduct.sizes) ? editingProduct.sizes.join(',') : editingProduct.sizes || ''} onChange={e => setEditingProduct({...editingProduct, sizes: e.target.value.split(',')})} />
            <Input label="Colors (comma separated)" value={Array.isArray(editingProduct.colors) ? editingProduct.colors.join(',') : editingProduct.colors || ''} onChange={e => setEditingProduct({...editingProduct, colors: e.target.value.split(',')})} />
            <div className="flex justify-end gap-2 pt-4">
               <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
               <Button type="submit">Save</Button>
            </div>
         </form>
      </Modal>
    </div>
  );
};

export const AdminOrders: React.FC = () => {
    const { orders } = useApp();
    return (
        <div>
             <h1 className="text-2xl font-bold dark:text-white mb-6">Orders</h1>
             <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Order ID</th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Total</th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {orders.map(o => (
                            <tr key={o.id}>
                                <td className="px-6 py-4 font-mono text-sm text-gray-900 dark:text-white">#{o.id.slice(-6)}</td>
                                <td className="px-6 py-4 text-sm text-gray-500">{new Date(o.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">${o.total.toFixed(2)}</td>
                                <td className="px-6 py-4">
                                    <Badge color={o.status === 'delivered' ? 'green' : o.status === 'shipped' ? 'blue' : 'yellow'}>
                                        {o.status}
                                    </Badge>
                                </td>
                            </tr>
                        ))}
                         {orders.length === 0 && <tr><td colSpan={4} className="p-4 text-center text-gray-500">No orders yet.</td></tr>}
                    </tbody>
                </table>
             </div>
        </div>
    )
}
