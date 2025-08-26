import React from 'react';
import { ErrorMessage } from 'formik';
import PropTypes from 'prop-types';
import { ErrorText } from './RegistrationFormError.styled';

export const RegistrationFormError = ({ name }) => {
  return (
    <ErrorMessage
      name={name}
      render={message => <ErrorText>{message}</ErrorText>}
    />
  );
};

RegistrationFormError.propTypes = {
  name: PropTypes.string.isRequired,
};
