import React from 'react';
import { useSelector } from 'react-redux';
import { selectAuthError } from '../../redux/selectors';
import { selectContactsError } from '../../redux/selectors';
import { ErrorContainer } from './ErrorMessage.styled';

export const ErrorMessage = () => {
  const authError = useSelector(selectAuthError);
  const contactsError = useSelector(selectContactsError);

  return (
    <>
      {authError ? (
        <ErrorContainer>
          <p>{authError.code}</p>
          <p>{authError.message}</p>
        </ErrorContainer>
      ) : (
        <ErrorContainer>
          <p>{contactsError.code}</p>
          <p>{contactsError.message}</p>
        </ErrorContainer>
      )}
    </>
  );
};
