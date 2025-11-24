import React, { createContext, useContext, useState, useEffect } from 'react';

const ContactContext = createContext();

export const useContacts = () => useContext(ContactContext);

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    try {
      const response = await fetch('/api/contacts');
      const data = await response.json();
      if (data.success) {
        setContacts(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch contacts:', error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async (contactData) => {
    try {
      const formData = new FormData();
      formData.append('name', contactData.name);
      formData.append('email', contactData.email);
      formData.append('phone', contactData.phone);
      if (contactData.image) {
        formData.append('avatar', contactData.image);
      }

      const response = await fetch('/api/contacts/create', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setContacts(prev => [...prev, data.data]);
        return true;
      }
      const errorMessage = data.errors && data.errors.length > 0 
        ? `${data.message}: ${data.errors.map(e => e.msg || e).join(', ')}`
        : data.message || 'Failed to add contact';
      alert(errorMessage);
      return false;
    } catch (error) {
      console.error('Error adding contact:', error);
      alert(error.message || 'An error occurred while adding contact');
      return false;
    }
  };

  const updateContact = async (id, contactData) => {
    try {
      const formData = new FormData();
      formData.append('name', contactData.name);
      formData.append('email', contactData.email);
      formData.append('phone', contactData.phone);
      if (contactData.image instanceof File) {
        formData.append('avatar', contactData.image);
      }

      const response = await fetch(`/api/contacts/update/${id}`, {
        method: 'PUT',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setContacts(prev => prev.map(c => c._id === id ? data.data : c));
        return true;
      }
      const errorMessage = data.errors && data.errors.length > 0 
        ? `${data.message}: ${data.errors.map(e => e.msg || e).join(', ')}`
        : data.message || 'Failed to update contact';
      alert(errorMessage);
      return false;
    } catch (error) {
      console.error('Error updating contact:', error);
      alert(error.message || 'An error occurred while updating contact');
      return false;
    }
  };

  const deleteContact = async (id) => {
    try {
      const response = await fetch(`/api/contacts/delete/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();

      if (data.success) {
        setContacts(prev => prev.filter(c => c._id !== id));
      } else {
        alert(data.message || 'Failed to delete contact');
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
      alert(error.message || 'An error occurred while deleting contact');
    }
  };

  const value = {
    contacts,
    addContact,
    updateContact,
    deleteContact
  };

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
};
