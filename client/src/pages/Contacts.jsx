import React, { useState } from 'react';
import { useContacts } from '../context/ContactContext';
import ContactCard from '../components/ContactCard';
import CreateContactModal from '../components/CreateContactModal';
import { Plus } from 'lucide-react';

const Contacts = () => {
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const handleAdd = async (data) => {
    return await addContact(data);
  };

  const handleEdit = async (data) => {
    const success = await updateContact(editingContact._id || editingContact.id, data);
    if (success) {
      setEditingContact(null);
    }
    return success;
  };

  const openEditModal = (contact) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingContact(null);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold">Contacts</h1>
        <div className="flex gap-2 items-center">
          <button className="px-4 py-2 rounded-lg font-medium bg-slate-800 text-white">Export</button>
          <button className="px-4 py-2 rounded-lg font-medium bg-slate-800 text-white">Import</button>
          <button 
            className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center" 
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {contacts.map(contact => (
          <ContactCard
            key={contact._id || contact.id}
            contact={contact}
            onEdit={openEditModal}
            onDelete={deleteContact}
          />
        ))}
      </div>

      <CreateContactModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={editingContact ? handleEdit : handleAdd}
        initialData={editingContact}
      />
    </div>
  );
};

export default Contacts;
