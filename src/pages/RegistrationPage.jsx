import React from 'react';
import { useSelector } from 'react-redux';
import { Section } from 'components/Section/Section';
import { Loader } from 'components/Loader/Loader';
import { RegisterForm } from 'components/RegisterForm/RegisterForm';
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage';
import { selectAuthIsLoading, selectAuthError } from '../redux/selectors';

const RegistrationPage = () => {
  const isLoading = useSelector(selectAuthIsLoading);
  const error = useSelector(selectAuthError);

  return (
    <>
      {isLoading && <Loader />}
      {error ? (
        <ErrorMessage />
      ) : (
        <Section title="Registration">
          <RegisterForm />
        </Section>
      )}
    </>
  );
};

export default RegistrationPage;
