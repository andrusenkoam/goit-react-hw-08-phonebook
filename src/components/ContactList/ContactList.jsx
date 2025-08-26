import React from 'react';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CiEdit } from 'react-icons/ci';
import { MdDeleteForever } from 'react-icons/md';
import { selectVisibleContacts } from '../../redux/selectors';
import { deleteContact } from '../../redux/operations';
import { EditModal } from 'components/EditModal/EditModal';
import { List, Item } from './ContactList.styled';

export const ContactList = () => {
  const [contactId, setContactId] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const contacts = useSelector(selectVisibleContacts);
  const dispatch = useDispatch();

  return (
    <>
      <List>
        {contacts.map(({ id, name, number }) => (
          <Item key={id}>
            <p>
              {name}: {number}
            </p>
            <div>
              <button
                type="button"
                title="Edit contact"
                onClick={() => {
                  setContactId(id);
                  setContactName(name);
                  setContactNumber(number);
                  setIsModalOpen(true);
                }}
              >
                <CiEdit size={20} />
              </button>
              <button
                type="button"
                title="Delete contact"
                onClick={() => dispatch(deleteContact(id))}
              >
                <MdDeleteForever size={20} />
              </button>
            </div>
          </Item>
        ))}
      </List>
      {isModalOpen && (
        <EditModal
          id={contactId}
          name={contactName}
          number={contactNumber}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};
