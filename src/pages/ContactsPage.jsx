import React from 'react';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Section } from 'components/Section/Section';
import { ContactForm } from 'components/ContactForm/ContactForm';
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage';
import { Filter } from 'components/Filter/Filter';
import { ContactList } from 'components/ContactList/ContactList';
import { Loader } from 'components/Loader/Loader';
import { fetchContacts } from '../redux/operations';
import {
  selectContacts,
  selectContactsIsLoading,
  selectContactsError,
} from '../redux/selectors';

const ContactsPage = () => {
  const contacts = useSelector(selectContacts);
  const isLoading = useSelector(selectContactsIsLoading);
  const error = useSelector(selectContactsError);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <>
      {isLoading && <Loader />}
      {error ? (
        <ErrorMessage />
      ) : (
        <>
          <Section title="Contacts">
            <ContactForm />
          </Section>
          {contacts.length !== 0 && (
            <Section>
              <Filter />
              <ContactList />
            </Section>
          )}
        </>
      )}
    </>
  );
};

export default ContactsPage;
