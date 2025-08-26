import React from 'react';
import { useSelector } from 'react-redux';
import { Section } from 'components/Section/Section';
import { Loader } from 'components/Loader/Loader';
import { LoginForm } from 'components/LoginForm/LoginForm';
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage';
import { selectAuthIsLoading, selectAuthError } from '../redux/selectors';

const LoginPage = () => {
  const isLoading = useSelector(selectAuthIsLoading);
  const error = useSelector(selectAuthError);

  return (
    <>
      {isLoading && <Loader />}
      {error ? (
        <ErrorMessage />
      ) : (
        <Section title="LogIn">
          <LoginForm />
        </Section>
      )}
    </>
  );
};

export default LoginPage;
