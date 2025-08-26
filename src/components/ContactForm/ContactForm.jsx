import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Formik } from 'formik';
import { object, string, number } from 'yup';
import { nanoid } from 'nanoid';
import { toast } from 'react-toastify';
import { BiSolidBookAdd } from 'react-icons/bi';
import { FormError } from './FormError/FormError';
import { selectContacts } from '../../redux/selectors';
import { addContact } from '../../redux/operations';
import { AddContactsForm, FormWraper, Input } from './ContactForm.styled';

const nameInputId = nanoid();
const numberInputId = nanoid();

const initialValues = {
  name: '',
  number: '',
};

const contactShema = object({
  name: string().min(2).required(),
  number: number().positive().integer().required(),
});

export const ContactForm = () => {
  const contacts = useSelector(selectContacts);
  const dispatch = useDispatch();
  const handleSubmit = (values, { resetForm }) => {
    if (
      contacts.find(
        contact => contact.name.toLowerCase() === values.name.toLowerCase()
      )
    ) {
      toast.warn(`${values.name} is already in contacts!`, {
        position: 'top-center',
        autoClose: 3000,
      });
      return;
    }

    dispatch(addContact(values));
    resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={contactShema}
      onSubmit={handleSubmit}
    >
      <AddContactsForm>
        <FormWraper>
          <div role="group">
            <label htmlFor={nameInputId}>Name</label>
            <Input
              id={nameInputId}
              type="text"
              name="name"
              placeholder="Enter name"
              required
            />
            <FormError name="name" />
          </div>
          <div role="group">
            <label htmlFor={numberInputId}>Number</label>
            <Input
              id={numberInputId}
              type="tel"
              name="number"
              placeholder="Enter number"
              required
            />
            <FormError name="number" />
          </div>
        </FormWraper>
        <button type="submit">
          <BiSolidBookAdd size={20} />
        </button>
      </AddContactsForm>
    </Formik>
  );
};
