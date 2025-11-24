import React from 'react';

const ContactCard = ({ contact, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-border rounded-lg p-6 flex flex-col items-center text-center shadow-sm">
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4 bg-slate-100 flex items-center justify-center">
        {(contact.imageUrl || contact.image) ? (
          <img src={contact.imageUrl || contact.image} alt={contact.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-2xl text-text-muted font-semibold">
            <span>{contact.name.charAt(0).toUpperCase()}</span>
          </div>
        )}
      </div>
      
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">{contact.name}</h3>
        <p className="text-text-muted text-sm mb-1">{contact.phone}</p>
        {contact.email && <p className="text-text-muted text-sm">{contact.email}</p>}
      </div>

      <div className="flex gap-2 mt-2 w-full">
        <button onClick={() => onEdit(contact)} className="flex-1 text-sm px-4 py-2 rounded-lg font-medium bg-primary text-white">Edit</button>
        <button onClick={() => onDelete(contact._id || contact.id)} className="flex-1 text-sm px-4 py-2 rounded-lg font-medium bg-danger text-white">Delete</button>
      </div>
    </div>
  );
};

export default ContactCard;
