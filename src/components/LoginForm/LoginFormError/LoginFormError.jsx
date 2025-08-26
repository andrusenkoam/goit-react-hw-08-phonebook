import React from 'react';
import { ErrorMessage } from 'formik';
import PropTypes from 'prop-types';
import { ErrorText } from './LoginFormError.styled';

export const LoginFormError = ({ name }) => {
  return (
    <ErrorMessage
      name={name}
      render={message => <ErrorText>{message}</ErrorText>}
    />
  );
};

LoginFormError.propTypes = {
  name: PropTypes.string.isRequired,
};
