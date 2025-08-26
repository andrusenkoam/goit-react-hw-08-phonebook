import React from 'react';
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { nanoid } from 'nanoid';
import { updateContact } from '../../redux/operations';
import {
  Overlay,
  EditForm,
  FormTitle,
  FormWraper,
  FormBtn,
} from './EditModal.styled';

const nameInputId = nanoid();
const numberInputId = nanoid();

export const EditModal = ({ id, name, number, onClose }) => {
  const [contactName, setContactName] = useState(name);
  const [contactNumber, setContactNumber] = useState(number);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleKeyDown = e => {
      if (e.code === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleClick = e => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleNameChange = e => {
    const { value } = e.target;
    setContactName(value);
  };

  const handleNumberChange = e => {
    const { value } = e.target;
    setContactNumber(value);
  };

  const handleSubmit = e => {
    e.preventDefault();
    const body = {
      id,
      name: contactName,
      number: contactNumber,
    };
    dispatch(updateContact(body));
    onClose();
  };

  return (
    <Overlay onClick={handleClick}>
      <EditForm onSubmit={handleSubmit}>
        <FormTitle>Edit contact</FormTitle>
        <FormWraper>
          <div role="group">
            <label htmlFor={nameInputId}>Edit name</label>
            <input
              type="text"
              id={nameInputId}
              name="name"
              value={contactName}
              onChange={handleNameChange}
            />
          </div>
          <div role="group">
            <label htmlFor={numberInputId}>Edit number</label>
            <input
              type="tel"
              id={numberInputId}
              name="number"
              value={contactNumber}
              onChange={handleNumberChange}
            />
          </div>
        </FormWraper>
        <FormBtn type="submit">Edit contact</FormBtn>
      </EditForm>
    </Overlay>
  );
};

EditModal.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string,
  number: PropTypes.string,
  onClose: PropTypes.func.isRequired,
};
