import React, { useState, useEffect } from 'react';
import Input from './Input';

const CreateContactModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    image: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        image: initialData.imageUrl || initialData.image || ''
      });
    } else {
      setFormData({ name: '', email: '', phone: '', image: '' });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit(formData);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg w-full max-w-lg shadow-xl">
        <h2 className="text-xl font-semibold mb-6">
          {initialData ? 'Edit Contact' : 'Create New Contact'}
        </h2>

        <form onSubmit={handleSubmit}>
          <Input
            label="Name*"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          
          <Input
            label="Email*"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <Input
            label="Phone No*"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />

          <div className="mb-4">
            <label className="label">Image*</label>
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button type="button" className="bg-slate-200 px-4 py-2 text-sm text-text-main border-r border-border relative">
                Choose File
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </button>
              <span className="px-4 py-2 text-sm text-text-muted truncate max-w-[200px]">
                {formData.image instanceof File 
                  ? formData.image.name 
                  : (formData.image ? 'Current Image' : 'No file chosen')}
              </span>
            </div>
            {formData.image && !(formData.image instanceof File) && (
              <div className="mt-2 text-xs text-text-muted">
                <a href={formData.image} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">View current image</a>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-4 mt-8">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg font-medium bg-white border border-border text-text-main">Discard</button>
            <button type="submit" className="px-4 py-2 rounded-lg font-medium bg-primary text-white">{initialData ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateContactModal;
